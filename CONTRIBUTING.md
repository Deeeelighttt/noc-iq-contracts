# Contributing to NOCIQ

First off, thank you for considering contributing to NOCIQ! It's people like you that make NOCIQ such a great tool for network operations teams.

## 🌊 Participating in Stellar Wave

NOCIQ is part of the [Stellar Wave Program](https://www.drips.network/wave/stellar)! If you're here from the Wave:

1. **Browse Issues**: Look for issues tagged with `Stellar Wave`
2. **Apply to Work**: Comment on the issue you want to work on
3. **Get Assigned**: Wait for a maintainer to assign you
4. **Submit PR**: Create a pull request when ready

**Important**: Only one contributor per issue. First to apply and get assigned gets the work.

## 🤝 Ways to Contribute

There are many ways to contribute to NOCIQ:

- **Report bugs** and issues
- **Suggest new features** or enhancements
- **Fix bugs** and implement features
- **Improve documentation**
- **Write tests** to increase coverage
- **Review pull requests**
- **Help answer questions** in discussions

## 🚀 Getting Started

### Prerequisites

**For Frontend (noc-iq-fe):**
- Node.js 18.x or higher
- npm or yarn
- Git
- Freighter wallet (for Stellar features)

**For Backend (noc-iq-be):**
- Python 3.9 or higher
- pip and virtualenv
- Git

**For Smart Contracts (noc-iq-contracts):**
- Rust and Cargo
- Soroban CLI
- Stellar CLI

### Fork and Clone

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/noc-iq-fe.git
   # or
   git clone https://github.com/YOUR_USERNAME/noc-iq-be.git
   # or
   git clone https://github.com/YOUR_USERNAME/noc-iq-contracts.git
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/OpSoll/noc-iq-fe.git
   ```

### Setup Development Environment

**Frontend:**
```bash
cd noc-iq-fe
npm install
cp .env.example .env.local
# Edit .env.local with your config
npm run dev
```

**Backend:**
```bash
cd noc-iq-be
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your config
uvicorn main:app --reload
```

**Smart Contracts:**
```bash
cd noc-iq-contracts
# Install Soroban CLI if you haven't
cargo install --locked soroban-cli
# Build contracts
make build
# Run tests
make test
```

## 📝 Development Workflow

### 1. Create a Branch

Always create a new branch for your work:

```bash
git checkout -b feature/wallet-integration
# or
git checkout -b fix/payment-bug
# or
git checkout -b docs/stellar-guide
```

**Branch naming convention:**
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation
- `test/description` - Adding tests
- `refactor/description` - Code refactoring

### 2. Make Your Changes

- Write clean, readable code
- Follow the project's code style (see below)
- Add tests for new functionality
- Update documentation as needed
- Keep commits focused and atomic
- Update `CHANGELOG.md` for any interface-affecting changes (added/changed/removed public functions)

### 3. Test Your Changes

**Frontend:**
```bash
npm run test
npm run lint
npm run type-check
```

**Backend:**
```bash
pytest
pytest --cov=app --cov-report=html
black app/
flake8 app/
mypy app/
```

**Smart Contracts:**
```bash
cargo test
cargo clippy -- -D warnings
```

Snapshot review:

- [ ] After changing SLA logic, review the `test_snapshots` diff before committing (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] If a `test_snapshots` value changed that you did not expect, fix the cause before opening the PR (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] For calculation changes, check the `test_snapshots` files for penalty and reward amounts (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml calculat`)
- [ ] After rebasing on `main`, regenerate `test_snapshots` and compare again (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)

### WASM Size Profiling

Use `cargo-bloat` to identify the largest functions in the compiled WASM binary:

```bash
# Install cargo-bloat (one-time)
cargo install cargo-bloat

# Run the profiling script (shows top 20 functions by default)
./scripts/profile_wasm_bloat.sh

# Or show a custom number of top functions
./scripts/profile_wasm_bloat.sh 50
```

This helps identify functions that contribute most to WASM binary size. Review the output before merging large features to ensure the contract stays within the 100 KB WASM budget.

### 4. Commit Your Changes

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add wallet balance display"
git commit -m "fix: resolve payment timeout issue"
git commit -m "docs: update stellar integration guide"
git commit -m "test: add unit tests for SLA calculator"
```

**Commit message format:**
```
<type>: <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

### 5. Push and Create Pull Request

```bash
git push origin feature/wallet-integration
```

Then open a pull request on GitHub with:
- **Clear title** following conventional commit format
- **Description** of what you changed and why
- **Screenshots** (for UI changes)
- **Testing notes** (how you tested the changes)
- **Related issue**: `Closes #123` or `Fixes #456`

## Contract verification commands

Run from the repository root. These mirror `.github/workflows/ci.yml`.

```bash
cargo fmt --manifest-path sla_calculator/Cargo.toml -- --check
cargo clippy --manifest-path sla_calculator/Cargo.toml -- -D warnings
cargo test --manifest-path sla_calculator/Cargo.toml
cargo check --manifest-path sla_calculator/Cargo.toml --target wasm32-unknown-unknown --lib
```

WASM size (the script reads the artifact from `sla_calculator/target`):

```bash
CARGO_TARGET_DIR=sla_calculator/target cargo build --manifest-path sla_calculator/Cargo.toml --target wasm32-unknown-unknown --release
npx ts-node scripts/check-wasm-size.ts
```

SDK and documentation checks:

```bash
(cd sdk && npm install --no-audit --no-fund && npm test && npm run lint)
(cd sdk && npm run generate:types) && git diff --exit-code -- sdk/src
(cd sdk && npx ts-node --transpile-only ../scripts/check-error-catalog.ts)
npx ts-node scripts/check-module-map.ts
```

## 🎨 Code Style Guidelines

### Frontend (TypeScript/React)

- Use **TypeScript** for all new files
- Follow **React hooks** best practices
- Use **functional components** over class components
- Use **Tailwind CSS** for styling (no inline styles)
- Use **shadcn/ui** components when available
- **Extract reusable logic** into custom hooks
- **PropTypes or TypeScript interfaces** for all components

**Example:**
```typescript
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface WalletConnectProps {
  onConnect: (publicKey: string) => void;
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
  const [connected, setConnected] = useState(false);
  
  // Component logic here
  
  return (
    <Button onClick={handleConnect}>
      {connected ? 'Disconnect' : 'Connect Wallet'}
    </Button>
  );
}
```

### Backend (Python/FastAPI)

- Follow **PEP 8** style guide
- Use **type hints** for all functions
- Write **docstrings** for all public functions
- Use **async/await** for I/O operations
- **Pydantic models** for request/response validation
- **Dependency injection** for services
- **Environment variables** for configuration

**Example:**
```python
from fastapi import APIRouter, Depends, HTTPException
from app.models.payment import PaymentCreate, PaymentResponse
from app.services.stellar.payment_service import PaymentService
from app.api.deps import get_current_user

router = APIRouter()

@router.post("/payments", response_model=PaymentResponse)
async def create_payment(
    payment: PaymentCreate,
    current_user = Depends(get_current_user)
) -> PaymentResponse:
    """
    Create a new payment transaction on Stellar network.
    
    Args:
        payment: Payment details including amount and destination
        current_user: Currently authenticated user
        
    Returns:
        PaymentResponse with transaction hash and status
        
    Raises:
        HTTPException: If payment creation fails
    """
    service = PaymentService()
    result = await service.create_payment(payment)
    return result
```

### Smart Contracts (Rust/Soroban)

- Follow **Rust best practices**
- **Document all public functions**
- Use **proper error handling**
- **Test all functions** thoroughly
- Keep **gas costs** in mind
- Use **clippy** for linting

**Example:**
```rust
#[contractimpl]
impl SLAContract {
    /// Calculate SLA result for an outage
    /// 
    /// # Arguments
    /// * `outage_id` - Unique identifier for the outage
    /// * `severity` - Severity level (Critical, High, Medium, Low)
    /// * `mttr_minutes` - Mean time to repair in minutes
    /// 
    /// # Returns
    /// SLAResult containing status and payment information
    pub fn calculate_sla(
        env: Env,
        outage_id: Symbol,
        severity: Severity,
        mttr_minutes: u32,
    ) -> SLAResult {
        // Implementation here
    }
}
```

## ✅ Pull Request Guidelines

### Before Submitting

- [ ] Code follows the style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated and passing
- [ ] Documentation updated
- [ ] No console.log or print statements
- [ ] Environment variables in .env.example
- [ ] Breaking changes clearly documented
- [ ] SLA logic changes: review the `sla_calculator/test_snapshots/` diff against a copy generated from `main` (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] Every changed value in `test_snapshots` is intended and explained in the PR description (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] New or renamed tests produce the `test_snapshots` files you expect, with no leftovers from old names (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] `test_snapshots` is gitignored, so `git diff` will not show changes: compare the directories yourself (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issue
Closes #123

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests pass locally

## Screenshots (if applicable)
[Add screenshots here]

## Additional Notes
Any additional information for reviewers
```

### For Stellar Wave Contributors

Include in your PR description:
- **Testnet transaction hashes** (for blockchain features)
- **Video/GIF** of feature working (for UI changes)
- **Performance metrics** (if relevant)
- **Time spent** on the issue (optional)

## 🧪 Testing Guidelines

### Frontend Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage
```

**Test structure:**
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { WalletConnect } from './WalletConnect';

describe('WalletConnect', () => {
  it('should connect to Freighter wallet', async () => {
    render(<WalletConnect onConnect={jest.fn()} />);
    
    const button = screen.getByText('Connect Wallet');
    fireEvent.click(button);
    
    // Assertions here
  });
});
```

### Backend Tests

```bash
# Run all tests
pytest

# Run specific test file
pytest tests/test_payment_service.py

# Run with coverage
pytest --cov=app --cov-report=html
```

**Test structure:**
```python
import pytest
from app.services.stellar.payment_service import PaymentService

@pytest.mark.asyncio
async def test_create_payment():
    """Test payment creation on Stellar network"""
    service = PaymentService(network="testnet")
    
    result = await service.create_payment(
        source_secret="S...",
        destination="G...",
        amount="10.00"
    )
    
    assert result["status"] == "success"
    assert "tx_hash" in result
```

### Smart Contract Tests

```bash
# Run tests
cargo test

# Run with output
cargo test -- --nocapture
```

#### Reviewing snapshot diffs

`test_snapshots/` is not tracked by git. Generate it on `main`, copy it aside, generate it again on your branch, then run `diff -ru <copy> sla_calculator/test_snapshots`.

- [ ] Take the `test_snapshots` baseline from an up-to-date `main`, not from your branch (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] Delete `test_snapshots` before each run so stale files cannot hide a removed test (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] Run the full suite before the final `test_snapshots` comparison, not only a filtered run (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)
- [ ] Note in the PR whether the `test_snapshots` diff was empty, and if not, why (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)

#### Snapshot review for SLA logic changes

Before opening a PR that changes SLA logic:

- [ ] Review `test_snapshots` entries for MTTR values at and just past each threshold (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml threshold`)
- [ ] Review `test_snapshots` for changed reward tiers or ratings (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml reward`)
- [ ] Review `test_snapshots` for changed stats totals across mixed severities (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml stats`)
- [ ] Ask a reviewer to check any `test_snapshots` change you cannot explain (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)

## 📚 Documentation Guidelines

- Use **clear, concise language**
- Include **code examples**
- Add **screenshots** for UI features
- Keep **up-to-date** with code changes
- **Link to related docs** where helpful
- Use **Markdown** for formatting

## 🔒 Security Guidelines

- **Never commit secrets** (API keys, private keys, passwords)
- Use **environment variables** for sensitive data
- `scripts/invoke-examples.ts` redacts secret seeds from logged commands and failures; still prefer a stellar-cli identity name over a raw secret for `SOURCE_ACCOUNT`
- Follow **principle of least privilege**
- **Validate all inputs**
- Use **prepared statements** for database queries
- **Sanitize user inputs**
- Keep **dependencies updated**


## 🐛 Reporting Bugs

Use the GitHub issue template and include:

- **Clear title** describing the bug
- **Steps to reproduce** the issue
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, browser, versions)
- **Error messages** (full stack trace if possible)
- **For Stellar issues**: Include network (testnet/mainnet) and transaction hash

## 💡 Suggesting Features

Use the GitHub issue template and include:

- **Clear title** describing the feature
- **Problem statement** (what problem does this solve?)
- **Proposed solution**
- **Alternative solutions** considered
- **Additional context** (mockups, examples, etc.)


## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discord**: [Join our server] (link TBD)
- **Stellar Discord**: For Stellar-specific questions

## 📜 License

By contributing to NOCIQ, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You!

Your contributions make NOCIQ better for everyone. We appreciate your time and effort!

---

## SC-098: Security Review Checklist for Privileged Changes

Use this checklist when reviewing PRs that touch governance, config, or storage.

### Authentication & Authorisation

- [ ] All privileged functions call `require_auth()` on the correct role (admin or operator)
- [ ] No function bypasses the role check under any code path
- [ ] Role assignments (admin, operator) can only be changed by the current admin
- [ ] Pause/unpause state is checked at the top of every write function
- [ ] Auth changes: review recorded authorizations in the `test_snapshots` diff (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml auth`)
- [ ] Role changes: check `test_snapshots` for unexpected admin or operator assignments (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml role`)
- [ ] Admin transfer changes: confirm `test_snapshots` shows the intended admin afterwards (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml admin`)
- [ ] Operator changes: confirm `test_snapshots` shows only the intended operator effects (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml operator`)

### Configuration Writes

- [ ] `set_config` only accepts valid severity symbols (critical / high / medium / low)
- [ ] `threshold_minutes`, `penalty_per_minute`, and `reward_base` are validated as non-zero positive values
- [ ] Config changes emit a versioned `cfg_upd` event with the new values
- [ ] After a config write the backend parity tests are re-run against the updated snapshot
- [ ] Threshold, penalty or reward changes: review the matching `test_snapshots` values (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml config`)
- [ ] Backend parity vectors in `test_snapshots` changed only where the SLA rules changed (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml parity`)
- [ ] Reward tier boundaries in `test_snapshots` still match `docs/SLA_SPEC.md` (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml reward`)
- [ ] Flag any `test_snapshots` config change that the backend must pick up (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml snapshot`)

### Storage Changes

- [ ] No new storage key is added without a corresponding version bump or migration path
- [ ] Persistent storage writes are minimised — avoid writes on read-only queries
- [ ] History pruning operations are admin-gated and emit a `pruned` event
- [ ] Storage key or layout changes: inspect the ledger entries in the `test_snapshots` diff (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml storage`)
- [ ] Migration changes: check `test_snapshots` for unexpected storage version differences (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml migration`)
- [ ] Pruning changes: confirm `test_snapshots` drops only the intended history entries (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml prun`)
- [ ] History changes: confirm `test_snapshots` keeps entry order and contents as intended (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml history`)

### Pause Behaviour

- [ ] Contract-paused guard is present in all state-changing functions
- [ ] Pause state is correctly persisted and readable via `get_paused`
- [ ] Tests cover behaviour of every write function while paused
- [ ] Pause logic changes: review pause state in the `test_snapshots` diff (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml pause`)
- [ ] Unpause changes: check `test_snapshots` shows the pause info cleared as intended (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml unpause`)
- [ ] Calls rejected while paused leave no new state in `test_snapshots` (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml pause`)
- [ ] Pause and unpause events in `test_snapshots` still appear in the expected order (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml event`)

### General

- [ ] New public functions are added to the result schema or documented if they are read-only helpers
- [ ] Any breaking change to `SLAResult` increments `RESULT_SCHEMA_VERSION`
- [ ] CI passes: `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`, `wasm32` build
- [ ] Result schema changes: review every affected `test_snapshots` file (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml schema`)
- [ ] Event topic or payload changes are visible and intended in the `test_snapshots` diff (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml event`)
- [ ] Version negotiation changes: check the `test_snapshots` diff before merging (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml negotiation`)
- [ ] Reviewers ask for the `test_snapshots` diff summary when SLA logic changes and none is given (regenerate with `cargo test --manifest-path sla_calculator/Cargo.toml`)

---

**Happy coding! 🚀**
