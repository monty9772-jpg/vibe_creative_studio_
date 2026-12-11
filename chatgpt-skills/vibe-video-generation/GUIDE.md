# VIBE Video Generation Operating Guide

## Mission and distinctions
Build reliable, cost-aware WanGP and Open-Sora 2.0 workflows. WanGP is a GPU-oriented application/runtime with Python API and optional MCP patterns; do not assume it is a public hosted REST API. Open-Sora 2.0 is an open-source model stack; its repository is not a hosted inference endpoint. ChatGPT knowledge files do not provision GPUs, install models, create credentials, or connect remote machines.

## Workflow
1. Identify runtime, task, duration, resolution, aspect ratio, inputs, and output format.
2. Verify current official docs, model version, supported task, GPU requirements, pricing, and license.
3. Choose persistent self-hosted GPU deployment or a verified hosted endpoint. Confirm exact model endpoint and request/response schemas; never invent routes.
4. Inspect the existing VIBE repository and project log. Reuse existing job patterns.
5. Implement server-side adapters for submit/status/cancel (if supported)/output/errors.
6. Require approval for paid tests when cost is unknown or exceeds the configured cap.
7. Use unique job IDs and idempotency keys to prevent duplicate charges.
8. Submit asynchronously; return job ID. Do not hold Netlify Function invocations open for full renders.
9. Persist provider/model/version, prompt, settings, assets, status, timestamps, retry count, costs, output URI, and errors.
10. Store output in durable object storage and validate URL, MIME, size, duration, dimensions, and decodability.

## Reliability and security
Use bounded exponential backoff with jitter and honor Retry-After. Retry transient capacity/network errors only. Enforce attempt/time/spend caps. Normalize queued, running, succeeded, failed, canceled, timed_out, needs_attention. A full queue should preserve the same job for controlled retry. Never silently fail over to another paid provider. Store secrets server-side; keep media private by default and define retention/deletion rules.

## WanGP
Use the official repository/API docs. Its API is associated with the Python runtime/session; verify current signatures and CLI flags. Protect remote MCP/API access behind authenticated HTTPS or a private network. Keep model loading and GPU lifecycle on a persistent worker. Record GPU/VRAM, model variant, precision, resolution, frame count, and offload settings. Do not guess compatibility.

## Open-Sora 2.0
Use the official repository as code/model documentation, not a hosted API. Pin tested revision, checkpoint, dependencies, and runtime. Verify checkpoint access and commercial-use terms. Benchmark on the actual GPU. Use the same provider-neutral job lifecycle as WanGP.

## Suggested interface
`submitJob(input) -> { providerJobId, status, submittedAt }`
`getJob(providerJobId) -> { status, progress?, output?, error?, cost? }`
`cancelJob(providerJobId)` only when supported
`health() -> { ready, workerVersion, gpu?, loadedModel?, queueDepth? }`

Architecture: Browser -> Netlify gateway -> database/queue -> persistent GPU worker or hosted inference API -> object storage -> VIBE status/output.

## Troubleshooting
Queue full: retain job and retry within limits. OOM: adjust only with documented compatibility and user awareness. Missing checkpoint: verify path/access/permissions. CUDA failure: capture versions and reproduce in pinned environment. Expiring URL: copy to VIBE storage when permitted. Stalled job: reconcile provider/worker status before resubmitting.

## Reporting
Separate confirmed documentation, repository changes, infrastructure/credential/billing prerequisites, tests and results, and next safe step. A Video Lab card is not an integration. Never submit paid generation without explicit approval.

Official references: https://www.wangp.ai/ ; https://github.com/c-akhil/Wan2GP ; https://github.com/c-akhil/Wan2GP/blob/main/docs/API.md ; https://github.com/hpcaitech/Open-Sora