# Live GitHub Repository Tracking — A to Z Guide

> **Workspace Note:** No `Repositories` section or GitHub API tracking code currently exists in `src/` of this workspace (`TEAM-SRM-HACKATHON-WEB_v1.0-master`). This guide explains the complete **A-to-Z architecture, API mechanics, data flow, and implementation concepts** for the described live GitHub repository tracking system.

---

## 1. High-Level Architecture

Live GitHub repository tracking combines **two complementary phases**:

1. **Initial Full Sync (Backfill):** Fetches historical baseline data when a repository is first connected or loaded:
   - **Commits**
   - **Pull Requests** (including opened, closed, and merged states)
   - **Issues** (including opened and closed states)
2. **Live Polling (Every 60 Seconds):** Periodically queries the **GitHub Repository Events API** to capture new activity in near real-time without re-fetching entire histories.

```text
┌──────────────────────────────────────────────────────────────────┐
│                     1. INITIAL SYNC (Once)                       │
│  GET /commits  ──▶  GET /pulls?state=all  ──▶  GET /issues       │
│         │                    │                     │             │
│         └────────────────────┴─────────────────────┘             │
│                              ▼                                   │
│                Normalize & Store Baseline State                  │
│             (Commits, PRs, Issues, Last Event ID)                │
└──────────────────────────────┬───────────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────────┐
│                 2. LIVE POLLING (Every 60s)                      │
│  GET /repos/{owner}/{repo}/events (+ If-None-Match: ETag)        │
│         │                                                        │
│         ├── 304 Not Modified ──▶ No new activity (0 rate cost)   │
│         └── 200 OK ──▶ Filter events newer than lastSeenEventId  │
│                              │                                   │
│                              ▼                                   │
│         Route by event.type:                                     │
│         • PushEvent              ──▶ Append new commits          │
│         • PullRequestEvent       ──▶ opened / closed / merged    │
│         • IssuesEvent            ──▶ opened / closed             │
└──────────────────────────────────────────────────────────────────┘
```

---

## 2. Phase 1 — Initial GitHub API Sync

When a repository (`owner/repo`) is first tracked, the client or backend imports a clean snapshot from the GitHub REST API (`https://api.github.com`).

### A. Importing Commits
- **Endpoint:** `GET /repos/{owner}/{repo}/commits?per_page=30`
- **What it returns:** Commit SHA (`sha`), commit message (`commit.message`), author (`commit.author.name`, `author.avatar_url`), timestamp (`commit.author.date`), and URL (`html_url`).
- **Key concept:** Use `sha` as the unique primary key so duplicate commits are never stored.

### B. Importing Pull Requests & Activity
- **Endpoint:** `GET /repos/{owner}/{repo}/pulls?state=all&sort=updated&direction=desc&per_page=30`
- **Why `state=all`:** By default, GitHub only returns `open` PRs. Passing `state=all` imports `open`, `closed`, and `merged` PRs in one pass.
- **How to detect `opened` vs `closed` vs `merged`:**
  - `state === "open"` → **Opened** (`created_at`)
  - `merged_at !== null` → **Merged** (`merged_at`)
  - `state === "closed" && merged_at === null` → **Closed without merging** (`closed_at`)

### C. Importing Issues & Activity
- **Endpoint:** `GET /repos/{owner}/{repo}/issues?state=all&sort=updated&direction=desc&per_page=30`
- **Important GitHub API quirk:** The `/issues` endpoint returns **both Issues and Pull Requests** (GitHub treats PRs as a subtype of issues).
- **How to separate them:** Filter out any item that has a `pull_request` property (`!item.pull_request`).
- **Activity states:**
  - `state === "open"` → **Issue Opened** (`created_at`)
  - `state === "closed"` → **Issue Closed** (`closed_at`)

### D. Pagination & Normalization
- GitHub paginates responses (default 30, max 100 per page) via the `Link` response header (`rel="next"`).
- All imported records are normalized into a unified **Activity Feed** schema so the UI can render commits, PRs, and issues in a single chronological timeline:
  ```js
  {
    id: "pr-142-merged",
    type: "pull_request",      // "commit" | "pull_request" | "issue"
    action: "merged",          // "committed" | "opened" | "closed" | "merged"
    title: "Add domain animations",
    actor: { login: "alice", avatarUrl: "..." },
    timestamp: "2026-12-30T14:20:00Z",
    url: "https://github.com/..."
  }
  ```

---

## 3. Phase 2 — Live Polling Every 60 Seconds

Instead of re-fetching `/commits`, `/pulls`, and `/issues` every minute (which wastes bandwidth and hits rate limits 3× faster), live polling uses a single endpoint:

- **Endpoint:** `GET /repos/{owner}/{repo}/events?per_page=30`
- **Polling Interval:** `60,000 ms` (60 seconds), matching GitHub's `X-Poll-Interval: 60` header.

### Mapping GitHub Events to Activity

| GitHub Event `type` | Payload Fields Checked | Resulting Activity |
|---|---|---|
| `PushEvent` | `payload.commits[]` (each has `sha`, `message`, `author`) | New **Commit** entries |
| `PullRequestEvent` | `payload.action` (`"opened"`, `"closed"`), `payload.pull_request.merged` | **PR Opened**, **PR Merged** (`action === "closed" && merged === true`), or **PR Closed** (`action === "closed" && !merged`) |
| `IssuesEvent` | `payload.action` (`"opened"`, `"closed"`) | **Issue Opened** or **Issue Closed** |

### Deduplication & Cursor Tracking
- Every GitHub event has a unique monotonic string `id` and `created_at` timestamp.
- Store `lastSeenEventId` (or a `Set` of seen activity IDs).
- On each 60-second poll, process only events whose `id` has not been seen yet, then prepend them to the activity feed.

---

## 4. Rate Limits, ETags & Efficiency

### A. Conditional Requests (`ETag` / `304 Not Modified`)
This is the most important optimization for 60-second polling:
1. On the first `/events` response, save the `ETag` header (e.g., `W/"abc123"`).
2. On subsequent polls, send `If-None-Match: W/"abc123"` in the request headers.
3. If nothing changed in the repository:
   - GitHub returns **`304 Not Modified`** with an empty body.
   - **Cost:** **0 requests** against your GitHub API rate limit!

### B. Rate Limits
- **Unauthenticated requests:** 60 requests/hour per IP (insufficient for continuous 60s polling without `304` caching).
- **Authenticated requests (Personal Access Token / GitHub App):** 5,000 requests/hour.
- **Security best practice:** Never embed a private GitHub token in frontend React code (`VITE_*` env vars are exposed in the browser bundle). Proxy authenticated requests through a backend or serverless function (e.g., Firebase Cloud Functions, since `firebase` is in this project's `package.json`).

---

## 5. Lifecycle & Edge Cases in React

When implementing the 60-second poller inside a React component (`Repositories.jsx`):

1. **Cleanup on Unmount:** Always clear `setInterval` in the `useEffect` return function to prevent memory leaks.
2. **AbortController:** Cancel in-flight `fetch()` calls if the user switches repositories or leaves the page.
3. **Tab Visibility (`document.visibilityState`):** Pause polling when the browser tab is hidden and resume (with an immediate refresh) when the tab becomes visible again.
4. **Error Backoff:** If GitHub returns `403` / `429` (rate limited), read `X-RateLimit-Reset` and pause polling until the reset timestamp instead of retrying every 60 seconds.

---

## 6. Polling vs. Webhooks (When to Use Which)

| Feature | 60s Event Polling | GitHub Webhooks |
|---|---|---|
| **Setup** | Simple (`fetch` + `setInterval`), works client-side or server-side | Requires a public backend URL + signature verification (`X-Hub-Signature-256`) |
| **Latency** | Up to 60 seconds | Instant (< 1 second) |
| **History Limit** | `/events` only keeps the last ~300 events / 90 days | Delivers every event going forward |
| **Best For** | Dashboards, hackathon team trackers, static/SPA sites | Production backends, CI/CD pipelines, database-backed feeds |

---

## 7. Quick Reference Checklist

- [x] **Initial Sync:** Fetch `/commits`, `/pulls?state=all`, and `/issues?state=all` (filtering out PRs from `/issues`).
- [x] **PR State Resolution:** Distinguish `opened`, `closed` (`!merged_at`), and `merged` (`Boolean(merged_at)`).
- [x] **60s Live Polling:** Poll `/repos/{owner}/{repo}/events` every `60_000 ms` with `If-None-Match` ETag headers.
- [x] **Event Routing:** Handle `PushEvent`, `PullRequestEvent`, and `IssuesEvent`.
- [x] **Deduplication:** Track seen event/activity IDs so re-polls never duplicate items.
- [x] **Cleanup & Visibility:** Use `AbortController`, `clearInterval`, and pause when the tab is hidden.
