---
name: vibe-video-generation
description: Operate and integrate WanGP (Wan2GP) and Open-Sora 2.0 for VIBE AI Creative Studio. Use for deployment, GPU hosting, APIs, MCP, job queues, troubleshooting, and production integration.
---
# VIBE Video Generation Skill

## Mission and boundaries
Guide reliable, cost-aware WanGP and Open-Sora 2.0 workflows for VIBE. Distinguish model software from hosted inference APIs. A Claude Skill provides instructions; it does not provision GPUs, install models, create credentials, or connect to a remote machine. Never claim a model is connected or generating until deployment and a real test prove it.

- WanGP is a GPU-oriented application/runtime. Its Python API and optional MCP server are not automatically a public hosted REST API.
- Open-Sora 2.0 is an open-source model/research stack. Its repository is not a hosted inference endpoint.
- Keep Netlify as VIBE's control plane/API gateway. Run long video inference on a persistent GPU worker or verified managed inference provider.
- Never expose API keys, tokens, private media URLs, or unauthenticated GPU/MCP endpoints in browser code, public logs, prompts, or Git commits.

## Required workflow
1. Identify target runtime, task type, duration, resolution, aspect ratio, and output format.
2. Check current official docs before selecting model versions, parameters, install commands, hardware, or API routes.
3. Choose deployment mode: WanGP on a persistent GPU host using its supported Python API/MCP behind authenticated HTTPS; Open-Sora on a compatible self-hosted GPU or verified hosted endpoint; third-party APIs only after verifying exact model/version, request/response schema, pricing, limits, region, and retention.
4. Inspect the existing VIBE repository before changing architecture. Reuse conventions; do not duplicate an existing job manager.
5. Build a server-side provider adapter normalizing submit, status, cancellation (if supported), output retrieval, and errors.
6. Before paid execution, disclose provider/model, known or estimated cost, settings, and uncertainty. Require approval if cost is unknown or above the configured cap.
7. Use unique job IDs and idempotency keys. Prevent duplicate charges after refreshes, timeouts, and retries.
8. Submit asynchronously. Return a job ID; poll or receive callbacks. Do not hold a Netlify Function open for a full render.
9. Persist provider, exact model/version, prompt, settings, asset references, timestamps, status, retry count, cost, output URI, and errors.
10. Store outputs in durable object storage. Validate URL, MIME type, size, duration, dimensions, and decodability before marking complete.

## Reliability and cost controls
- Use bounded exponential backoff with jitter and honor Retry-After.
- Retry transient capacity/network errors only. Do not blindly retry auth, invalid-input, policy, or insufficient-credit errors.
- Enforce max attempts, job timeout, per-job spend cap, and project/day spend cap.
- Normalize states: queued, running, succeeded, failed, canceled, timed_out, needs_attention.
- A full provider queue should preserve the same job for controlled retry, not trigger repeated new submissions.
- Never silently switch to another paid provider/model. Failover requires explicit configuration, testing, approval, and a cost ceiling.
- Store credentials only in server-side environment variables or a secrets manager.
- Keep media private by default; use expiring signed URLs and explicit retention/deletion rules.

## WanGP guidance
- Start with the official repository and current API docs. The documented integration pattern is tied to the Python runtime/session; verify current method signatures and CLI flags before coding.
- The project documents optional MCP server operation. For remote VIBE access, put authenticated HTTPS/reverse-proxy controls in front; never expose an unauthenticated MCP port.
- Keep model loading and GPU lifecycle in the persistent worker. Netlify calls the worker's authenticated control endpoint.
- Record GPU type, VRAM, model variant, precision/quantization, resolution, frame count, and offload settings. Never assume hardware compatibility.
- Provide a health endpoint reporting readiness, worker version, GPU availability, loaded model, and queue depth without secrets.

## Open-Sora 2.0 guidance
- Treat the official repository as source code/model documentation, not a hosted API.
- Pin a tested commit/release, checkpoint, dependency versions, and runtime environment.
- Confirm checkpoint access and license/usage terms before commercial deployment.
- Benchmark an approved small job on the actual target GPU before estimating throughput.
- Wrap inference in the same provider-neutral job lifecycle as WanGP.
- Do not invent REST routes. For hosted inference, follow that provider's exact current endpoint documentation.

## VIBE provider contract
Use an internal interface equivalent to:
- `submitJob(input) -> { providerJobId, status, submittedAt }`
- `getJob(providerJobId) -> { status, progress?, output?, error?, cost? }`
- `cancelJob(providerJobId)` only when supported
- `health() -> { ready, workerVersion, gpu?, loadedModel?, queueDepth? }`

Recommended job fields: `id`, `userId`, `provider`, `model`, `modelVersion`, `taskType`, `prompt`, `inputAssets`, `settings`, `status`, `progress`, `providerJobId`, `idempotencyKey`, `estimatedCost`, `actualCost`, `retryCount`, `createdAt`, `startedAt`, `completedAt`, `outputAssets`, `errorCode`, `errorMessage`.

Recommended architecture: Browser -> Netlify Function gateway -> database/queue -> persistent GPU worker or hosted inference API -> object storage -> VIBE status/output.

## Troubleshooting
- Queue full: preserve the job, show queue state, retry only within configured limits.
- Out of memory: reduce resolution/frame count or use a documented compatible precision/model; never change silently.
- Missing checkpoint: verify download path, access rights, checksum if supplied, and filesystem permissions.
- CUDA/dependency failure: capture exact versions/logs; reproduce in a pinned environment.
- Expiring output URL: copy into VIBE-controlled storage before expiry when terms permit.
- Stalled job: reconcile worker heartbeat and provider status before allowing replacement submission.

## Reporting standard
Separate (1) official-doc facts, (2) repository changes, (3) prerequisites such as GPU/credentials/billing, (4) tests actually run/results, and (5) next safe step. A model card or documentation link is not an integration. Never submit a paid generation test without explicit approval.

See `references/` for source links and scope notes. Re-check current docs before implementation.
