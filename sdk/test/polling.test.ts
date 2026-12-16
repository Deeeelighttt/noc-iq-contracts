import { describe, it, expect, vi, afterEach } from "vitest";
import {
  SLACalculatorClient,
  TimeoutError,
  CANCELLED_ERROR_CODE,
  TransactionStatusResult,
  Transport,
} from "../src/client";

const config = {
  contractId: "CABC1234567890ABCDEF",
  networkPassphrase: "Testnet ; SDF Network ; September 2015",
  rpcUrl: "https://soroban-testnet.stellar.org",
};

class NeverConfirmingClient extends SLACalculatorClient {
  calls = 0;
  protected async getTransactionStatus(txHash: string): Promise<TransactionStatusResult> {
    this.calls += 1;
    return { status: "PENDING", txHash };
  }
}

describe("transaction status polling deadline", () => {
  afterEach(() => vi.useRealTimers());

  it("rejects with TimeoutError exactly at the deadline", async () => {
    vi.useFakeTimers();
    const client = new NeverConfirmingClient(config);
    let error: unknown;
    const pending = client.waitForTransactionConfirmation("tx-1", 5000).catch((e) => {
      error = e;
    });

    await vi.advanceTimersByTimeAsync(4999);
    expect(error).toBeUndefined();

    await vi.advanceTimersByTimeAsync(1);
    await pending;
    expect(error).toBeInstanceOf(TimeoutError);
    expect((error as Error).message).toContain("tx-1");
    // Polls at 0s, 1s, 3s and at the 5s deadline.
    expect(client.calls).toBe(4);
  });
});

describe("cancelled requests", () => {
  it("maps an abort during a request to a typed cancelled result", async () => {
    const controller = new AbortController();
    let calls = 0;
    const transport: Transport = () => {
      calls += 1;
      return new Promise(() => {});
    };
    const client = new SLACalculatorClient({ ...config, transport }).withSignal(controller.signal);

    const pending = client.getStats();
    controller.abort();

    expect(await pending).toMatchObject({
      ok: false,
      cancelled: true,
      errorCode: CANCELLED_ERROR_CODE,
    });
    expect(calls).toBe(1);
  });
});
