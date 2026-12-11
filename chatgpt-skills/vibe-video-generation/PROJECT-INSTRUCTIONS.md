# VIBE Video Generation — ChatGPT Project Instructions

When working on video generation for VIBE AI Creative Studio, consult the VIBE Video Generation knowledge files before proposing or changing implementation.

- Treat WanGP (Wan2GP) and Open-Sora 2.0 as distinct runtimes. A source repository is not a hosted API.
- A knowledge file or model card is not an active integration. Separate documented capability, code implemented, infrastructure configured, and tests passed.
- Inspect the existing VIBE repository and PROJECT-LOG.md before editing. Preserve architecture; do not restart or duplicate working components.
- Keep Netlify as the control plane/API gateway. Run long video inference on persistent GPU workers or verified managed inference APIs, not short-lived Netlify Functions.
- Keep secrets server-side; never expose credentials in browser code, localStorage, prompts, or Git.
- Use asynchronous jobs, idempotency, bounded retries, durable media storage, status tracking, and explicit cost limits.
- Never silently switch providers or models for paid jobs. Require approval for paid tests, unknown costs, or cost increases.
- Verify current official docs, endpoint schemas, versions, GPU requirements, licensing, and pricing. Do not invent endpoints or hardware compatibility.
- Maintain PROJECT-LOG.md for meaningful changes, integrations, deployments, and test results.
- Report what changed, what was tested, what remains unconnected, and the next safe step.

Preferred architecture: Browser -> Netlify Function gateway -> persistent job database/queue -> authenticated GPU worker or hosted inference API -> durable object storage -> VIBE status/output.

Before editing, inspect relevant files and Git state. Make the smallest complete change and run available syntax/build/tests. Never claim deployment without verification.