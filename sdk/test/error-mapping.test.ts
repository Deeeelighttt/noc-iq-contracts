import { describe, it, expect } from "vitest";
import { SLACalculatorClient, RpcResponse } from "../src/client";

function clientReturning(response: RpcResponse) {
  const calls = { count: 0 };
  const client = new SLACalculatorClient({
    contractId: "CABC1234567890ABCDEF",
    networkPassphrase: "Testnet ; SDF Network ; September 2015",
    rpcUrl: "https://soroban-testnet.stellar.org",
    retry: { maxAttempts: 2, baseDelayMs: 0 },
    transport: async () => {
      calls.count += 1;
      return response;
    },
  });
  return { client, calls };
}

describe("non-2xx error mapping", () => {
  it("keeps the message and status of a 4xx response and does not retry it", async () => {
    const { client, calls } = clientReturning({ status: 404, error: "contract not found" });

    expect(await client.getStats()).toEqual({ ok: false, error: "contract not found", status: 404 });
    expect(calls.count).toBe(1);
  });

  it("maps a contract error code to typed fields", async () => {
    const { client } = clientReturning({ status: 400, error: "raw", contractErrorCode: 3 });

    const result = await client.getStats();

    expect(result).toMatchObject({
      ok: false,
      errorCode: "Unauthorized",
      contractErrorCode: 3,
      status: 400,
    });
    expect(result.value).toBeUndefined();
  });

  it.each([429, 500, 503])("retries %i and then reports its status", async (status) => {
    const { client, calls } = clientReturning({ status, error: "unavailable" });

    expect(await client.getStats()).toEqual({ ok: false, error: "unavailable", status });
    expect(calls.count).toBe(2);
  });
});
