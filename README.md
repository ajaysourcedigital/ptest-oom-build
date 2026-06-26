# ptest-oom-build

**Adversarial container test #5 — memory pressure (build + runtime OOM).**

Two failure modes in one app:
- **Build**: `npm run build` (build.js) allocates ~400MB → stresses the build job's memory.
- **Runtime**: server.js leaks ~25MB/sec → exceeds the **free-tier 512Mi limit** → OOMKilled → CrashLoopBackOff.

## What it tests
- Build-job memory limits + whether a build OOM produces a clear error.
- Runtime OOMKill on free tier: does pandastack surface "OOMKilled" clearly?
- Does the All-Logs view show the crash-restart loop?

## Expected outcome
- Build: ⚠️ may pass (400MB) or OOM depending on build-job limits.
- Deploy: ✅ comes up, serves briefly, then ❌ **OOMKilled ~20-25s in → CrashLoopBackOff**.
  → Tests OOM surfacing + whether the user is told to upgrade the tier.

## Deploy settings
- Runtime: nodejs · build: `node build.js` · start: `node server.js` · Port: 8080 · Tier: free
