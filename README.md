# Solana Staking Program (Learning Exercise)

> Single-program, permissionless staking with multiple pools, fixed inflation (v1),
> no global hot accounts, and explicit documentation of design trade-offs.

---

## High-level goals

- [ ] Single upgradable Solana program
- [ ] Native SPL token with mint authority owned by the program
- [ ] Global inflation (v1: fixed tokens / period, v2: APR-based)
- [ ] Permissionless creation of identical stake pools
- [ ] Users can stake into multiple pools
- [ ] Users claim rewards **once**, across all pools
- [ ] No single global writable (“hot”) account per transaction
- [ ] Designed as a learning reference, not production-optimized

---

## Tooling & setup

- [ ] Rust program (Pinocchio-style structure)
- [ ] Lite SVM for local development
- [ ] Bankrun for testing
- [ ] Rust unit tests first
- [ ] GitHub Actions CI
- [ ] Automatic deploy to **Devnet** on merge to `main`

---

## Token & mint authority

- [ ] Create SPL token mint (external script)
- [ ] Mint initial supply
- [ ] Transfer **mint authority** to program PDA
- [ ] Program mints rewards only via CPI
- [ ] Keep scripts for:
  - [ ] Mint creation
  - [ ] Authority transfer
  - [ ] Devnet bootstrap

---

## Global state

- [ ] Global config PDA
- [ ] Stored values:
  - [ ] fixed_reward_per_period (v1)
  - [ ] reward_period_seconds
  - [ ] last_reward_timestamp
  - [ ] testing_flag (short reward periods)
- [ ] **No total-staked counter stored globally** (intentional)

### Design note
> Avoid tracking total stake in a single central account to prevent a system-wide hot account.
> This sacrifices simplicity for scalability and educational value.

---

## Stake pools

- [ ] Permissionless pool creation
- [ ] All pools identical (v1)
- [ ] Pool state contains:
  - [ ] pool_id / PDA seed
  - [ ] total_staked (pool-local only)
  - [ ] reward_per_share accumulator
  - [ ] last_updated_timestamp

### Design note
> Pool-local state is acceptable as a writable account.
> Global writable state per stake operation is not.

---

## User stake accounts

- [ ] Users stake via **user stake accounts**
- [ ] Do NOT preallocate a massive account per user
- [ ] Options (to be evaluated):
  - [ ] One stake account per (user, pool)
  - [ ] One user account with bounded vector of pool positions
- [ ] Track per position:
  - [ ] amount_staked
  - [ ] reward_debt / last_reward_per_share

### Open issue
> Multiple pools per user vs account size limits (≈10 KB).
> Simpler model preferred for v1; optimize later.

---

## Reward calculation (core learning problem)

- [ ] Rewards minted lazily (on interaction)
- [ ] Snapshot-based accounting using timestamps
- [ ] Users **claim rewards across all pools in one instruction**

### Candidate designs (documented, not all implemented)

- [ ] Reward-per-share accumulator (preferred)
- [ ] Epoch-based snapshots
- [ ] Pool-isolated inflation buckets

### Chosen (v1)
- [ ] Reward-per-share per pool
- [ ] Pool updates its accumulator on:
  - [ ] stake
  - [ ] unstake
  - [ ] claim

### Explicit non-goal
> No background keepers, crons, or automatic syncing.

---

## Inflation model

- [ ] v1: fixed tokens per reward period
- [ ] v2 (future):
  - [ ] APR-based inflation
  - [ ] Geometric compounding
  - [ ] Period-based mint calculation

---

## Instructions

- [ ] initialize_global_state
- [ ] create_pool
- [ ] stake
- [ ] unstake
- [ ] claim_rewards (all pools)
- [ ] (optional) admin_update_config

---

## No hot account guarantee

- [ ] No instruction requires a system-wide writable account
- [ ] Only pool-local and user-local accounts are writable
- [ ] Global config read-only in normal operations

---

## Testing

- [ ] Unit tests for:
  - [ ] reward math
  - [ ] edge cases (zero stake, first staker)
  - [ ] multi-pool claims
- [ ] Short reward periods via testing flag
- [ ] Bankrun-based execution tests

---

## CI / Deployment

- [ ] GitHub Actions:
  - [ ] build
  - [ ] test
  - [ ] deploy to Devnet on `main`
- [ ] Secrets for deploy keypair
- [ ] Program upgrade flow documented

---

## Explicit trade-offs (documented on purpose)

- [ ] Simplicity over optimal gas usage
- [ ] Lazy reward minting over precise time accuracy
- [ ] No global totals → more complex math
- [ ] Learning clarity > production readiness

---

## Future extensions (out of scope for v1)

- [ ] APR-based inflation
- [ ] Pool weights / multipliers
- [ ] Lockups
- [ ] Governance / admin controls
- [ ] Squads-based program management
- [ ] Public documentation pass
