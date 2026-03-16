# try-github-merge-queue

A hands-on demo project for exploring **GitHub's Merge Queue** feature.  
Includes a real Node.js library with unit tests, integration tests, linting, security scans, and performance benchmarks — all wired up to show exactly how the merge queue differs from regular PR CI.

---

## Project Structure

```
try-github-merge-queue/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                  # Unit tests + build  (PR + merge_group)
│   │   ├── lint.yml                # ESLint + secret scan (PR + merge_group)
│   │   ├── integration-tests.yml   # Integration tests    (merge_group ONLY)
│   │   ├── security-scan.yml       # Security gate        (merge_group ONLY)
│   │   └── performance.yml         # Perf benchmark       (merge_group ONLY)
│   └── pull_request_template.md
├── src/
│   ├── calculator.js               # Arithmetic utilities
│   ├── validator.js                # Input validation utilities
│   └── index.js                    # Public API barrel
├── tests/
│   ├── calculator.test.js          # Unit tests
│   ├── validator.test.js           # Unit tests
│   └── integration.test.js         # Integration tests
├── scripts/
│   └── build.js                    # Simulated build step
├── .eslintrc.json
├── .gitignore
└── package.json
```

---

## How the Merge Queue Works (Conceptually)

```
Developer clicks "Merge" on GitHub
          │
          ▼
  PR enters the Merge Queue
          │
          ▼
  GitHub creates a temporary merge commit
  (your branch + latest main = merged result)
          │
          ├──► merge_group checks run against the merged commit
          │         • CI (unit tests + build)
          │         • Lint
          │         • Integration Tests  ◄── runs only here, not on PR push
          │         • Security Scan      ◄── runs only here, not on PR push
          │         • Performance        ◄── runs only here, not on PR push
          │
          ├── ALL PASS? ──► PR is automatically merged into main ✅
          │
          └── ANY FAIL? ──► Merge is cancelled, PR is removed from queue ❌
                            Developer gets notified with which check failed
```

---

## Workflow Trigger Strategy

| Workflow              | `pull_request` | `merge_group` | Why                                                      |
|-----------------------|:--------------:|:-------------:|----------------------------------------------------------|
| `ci.yml`              | ✅             | ✅            | Fast unit feedback on PR + final gate in queue           |
| `lint.yml`            | ✅             | ✅            | Catch style issues early + re-validate at merge          |
| `integration-tests.yml` | ❌           | ✅            | Slow/expensive — only worth running at the final gate    |
| `security-scan.yml`   | ❌             | ✅            | Scans the merged result, not stale branch state          |
| `performance.yml`     | ❌             | ✅            | Regression check against what will actually land in main |

---

## Step-by-Step Setup Guide

### 1. Push this repo to GitHub

```bash
git init
git add .
git commit -m "chore: initial demo project"
git remote add origin https://github.com/YOUR_USERNAME/try-github-merge-queue.git
git push -u origin main
```

### 2. Enable Merge Queue via Branch Protection

1. Go to your repo on GitHub.
2. Navigate to **Settings → Branches → Add branch protection rule**.
3. Set **Branch name pattern**: `main`
4. Enable the following settings:

   | Setting | Value |
   |---|---|
   | Require a pull request before merging | ✅ |
   | Require approvals | 1 (recommended) |
   | Require status checks to pass before merging | ✅ |
   | Require branches to be up to date before merging | ✅ |
   | **Require merge queue** | ✅ ← this is the key setting |

5. Under **Required status checks**, add:
   - `Unit Tests (Node 18.x)`
   - `Unit Tests (Node 20.x)`
   - `Build`
   - `ESLint`
   - `Secret Detection`
   - `Integration Tests`
   - `Staging Smoke Test`
   - `Dependency Vulnerability Audit`
   - `License Compliance Check`
   - `Static Code Analysis`
   - `Security Gate Summary`
   - `Performance Benchmark`

6. Click **Save changes**.

### 3. Configure Merge Queue Settings (Optional)

Under **Settings → Merge Queue**:

| Setting | Recommended Value | Description |
|---|---|---|
| Merge method | Squash | Keeps main history clean |
| Maximum PRs to merge | 5 | Max PRs merged together in one batch |
| Minimum PRs to merge | 1 | Don't wait for more PRs to batch |
| Wait timer | 5 minutes | Time to wait for more PRs before merging |
| Status check timeout | 60 minutes | Max time to wait for checks |

### 4. Try It Out

1. Create a feature branch:
   ```bash
   git checkout -b feature/my-change
   ```

2. Make a change, e.g., add a new function to `src/calculator.js` and a test.

3. Push and open a PR:
   ```bash
   git push -u origin feature/my-change
   # Open a PR on GitHub targeting main
   ```

4. Watch: `ci.yml` and `lint.yml` run on the PR push (fast feedback).

5. Click **"Merge when ready"** (or "Add to merge queue").

6. Watch: `integration-tests.yml`, `security-scan.yml`, and `performance.yml` now trigger with `merge_group` event.

7. If all pass → your PR is automatically merged. If any fail → merge is cancelled.

---

## Running Locally

```bash
# Install dependencies
npm install

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run all tests
npm test

# Lint
npm run lint

# Build
npm run build
```

---

## Key Concepts Demonstrated

### `merge_group` Event
The special GitHub Actions trigger that fires when a PR enters the merge queue:

```yaml
on:
  merge_group:
    types:
      - checks_requested
```

### Why Use a Merge Queue?
1. **Race condition prevention** — Checks run against the merged result, not stale branch state.
2. **Batching** — Multiple PRs can be grouped and tested together for efficiency.
3. **Automatic merge** — No manual "merge" click after checks pass.
4. **Immovable gates** — Required checks cannot be bypassed.

### Partial Trigger Strategy
Not every workflow needs to run on every PR push. By using `merge_group` exclusively for heavy checks you get:
- **Fast PR CI** (seconds to minutes for unit tests + lint)
- **Thorough merge gate** (integration + security + performance only when it matters most)

---

## Demo Scenarios to Try

| Scenario | How to Trigger |
|---|---|
| **Happy path** | Make any valid change, open PR, add to queue → all checks pass → auto-merge |
| **Unit test failure** | Break a test in `tests/calculator.test.js`, open PR → CI fails on PR push |
| **Integration test failure** | Make `integration.test.js` throw → check passes on PR push but fails in merge queue |
| **Security gate failure** | Add `const password = "hardcoded123"` to a source file → security scan blocks merge |
| **Performance regression** | Add an infinite loop or `Thread.sleep` equivalent → performance check blocks merge |
| **Race condition demo** | Open two PRs simultaneously → merge queue batches them and tests the combined result |
