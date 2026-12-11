# VIBE integration notes

VIBE frontend/dashboard and server-side API gateway are hosted on Netlify. Netlify Functions are appropriate for validation, auth, job creation, routing, status reads, and signed URL issuance. GPU inference and long video renders belong on persistent GPU workers or managed inference services, not short-lived Netlify Functions. Use durable object storage and a persistent database/queue for job state. Keep provider credentials server-side.

Suggested rollout:
1. Pin exact WanGP and Open-Sora versions and supported tasks.
2. Deploy WanGP privately on one GPU host.
3. Add a health check and approved low-cost test.
4. Implement the VIBE provider adapter and asynchronous job lifecycle.
5. Add durable output storage and retention/deletion rules.
6. Deploy Open-Sora as a second adapter after pinning and benchmarking its environment.
7. Add failover only after both adapters have independent successful tests and cost controls.

A Video Lab model card does not mean the runtime is deployed or connected.
