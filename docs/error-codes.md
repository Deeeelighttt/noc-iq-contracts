# Contract error codes

Source of truth: the `SLAError` enum in `sla_calculator/src/lib.rs`. A contract
failure reaches integrators as `Error(Contract, #<code>)`.

| Code | Name | Meaning | Common cause |
| ---: | --- | --- | --- |
| 1 | `AlreadyInitialized` | `initialize` was already run | Calling `initialize` twice |
| 2 | `NotInitialized` | Contract state is missing | Calling before `initialize` |
| 3 | `Unauthorized` | Caller does not hold the required role | Wrong admin or operator address, or accepting a proposal made for someone else |
| 4 | `ConfigNotFound` | No config stored for the severity | Missing tier after a config import |
| 5 | `VersionMismatch` | Stored storage version differs from the code | Upgrade without `migrate` |
| 6 | `ContractPaused` | Calculation is paused | `calculate_sla` or `batch_calculate` during a pause |
| 7 | `NoPendingTransfer` | There is no live proposal | Nothing proposed, already cancelled, or expired after 7 days |
| 8 | `InvalidThreshold` | Threshold breaks a per-severity or ordering rule | For example a `critical` threshold above 60 minutes |
| 9 | `InvalidPenalty` | Penalty breaks a per-severity or ordering rule | For example a `critical` penalty below 50 |
| 10 | `InvalidReward` | Reward value rejected | Raised by the reward cap module |
| 11 | `InvalidSeverity` | Severity is not `critical`, `high`, `medium` or `low` | Typo or different letter case |
| 12 | `RetentionLimitOutOfRange` | Retention limit outside 50 to 5000 | `set_retention_limit` with a bad value |
| 13 | `DuplicateOutageInput` | Same outage ID submitted with different inputs | Retrying with a new MTTR, or a repeated ID inside a batch |
| 14 | `InvalidPenaltyAmount` | Computed penalty is not negative | Unexpected config values |
| 15 | `InvalidRewardAmount` | Computed reward rejected | Raised by the reward cap module |
| 16 | `InvalidOutageId` | Outage ID rejected | Defined, not currently raised |
| 17 | `MalformedSymbolInput` | Symbol contains invalid characters | Defined, not currently raised |
| 18 | `InvalidMTTR` | MTTR rejected | An MTTR of 0 in a batch item (`calculate_sla` accepts 0) |
| 19 | `ThresholdOutOfBounds` | Value outside the allowed bounds | An empty or oversized batch |
| 20 | `PenaltyOutOfBounds` | Penalty outside 1 to 10000 | `set_config` with a bad penalty |
| 21 | `RewardOutOfBounds` | Reward base outside 1 to 100000 | `set_config` with a bad reward |
| 22 | `InvalidMonth` | Month outside 1 to 12 | Monthly compliance query |
| 23 | `InvalidTimestampSequence` | Timestamps are out of order | Event ingested older than the previous one, or ending before it starts |
| 24 | `DivisionByZero` | Zero denominator in SLA maths | Zero-length window |
| 25 | `ThresholdBelowMinimum` | Threshold below 1 minute | `set_config` with 0 |
| 26 | `ThresholdAboveMaximum` | Threshold above 1440 minutes | `set_config` above 24 hours |

The same codes and names are returned on chain by `get_failure_schema()`.
