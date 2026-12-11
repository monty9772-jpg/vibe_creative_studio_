# VIBE AI Creative Studio — Project Log

Last updated: 2026-12-09

## Repository and production

- GitHub repository: https://github.com/monty9772-jpg/vibe_creative_studio_
- Production branch: `main`
- Local Git clone: `$HOME/Documents/VIBE-AI-Creative-Studio/vibe-github-sync`
- Netlify project: `vibe-ai-creative-studio2`
- Netlify project ID: `750abc24-ea9c-405a-bab6-ee97d4c0f21d`
- Production URL: https://vibe-ai-creative-studio2.netlify.app
- Netlify build command: `node scripts/build.mjs`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

## Current application capabilities

- Responsive creative-studio dashboard and navigation.
- Local image, video, and audio preview.
- Identity-preservation control enabled by default.
- Appearance controls for hair, wardrobe, lighting, environment, workflow, and enhancement.
- Production brief preparation, project creation, and activity log.
- Reusable appearance presets.
- Browser-local persistence for projects, looks, and activity history using localStorage.
- Temporary source media and object URLs are not persisted.
- Browser-local records do not sync across browsers or devices.

## AI production gateway

Server-side Netlify function: `netlify/functions/ai-gateway.mjs`

The AI Production panel is implemented in `ai-studio.js`. Provider credentials are read server-side and must never be placed in browser code.

Implemented provider workflows:
- fal FLUX Pro text-to-image.
- fal FLUX Kontext image editing.
- fal Kling 3 Pro image-to-video.
- ElevenLabs audio isolation.
- ElevenLabs text-to-speech.
- Sync Labs lipsync-2 using publicly accessible HTTPS media URLs.

Environment variable names:
- `FAL_KEY`
- `ELEVENLABS_API_KEY`
- `SYNC_API_KEY`

Status and limitations:
- The provider readiness endpoint previously reported all three provider credentials as present. Presence does not prove that provider authentication, account permissions, or generation jobs work.
- No paid generation jobs have been submitted; provider workflows remain unverified end-to-end.
- Do not submit paid tests until the owner confirms credits/budget are available.
- Current browser uploads are limited to 3 MB.
- Lip-sync requires publicly accessible HTTPS media URLs.
- Generated media is returned through provider URLs; permanent cloud media storage is not implemented.
- fal requests set `X-Fal-Store-IO: 0`; this is not a guarantee of zero retention across provider/CDN systems.

## Build, deployment, and Git workflow

- Build packaging uses `scripts/build.mjs` and `netlify.toml`.
- Netlify Functions are deployed from `netlify/functions`.
- GitHub-to-Netlify continuous deployment was configured on 2026-12-09.
- Netlify added a deploy key to the GitHub repository and configured GitHub notification webhooks.
- Production branch: `main`.
- Automatic deployments from GitHub branches and pull requests are enabled.
- Verified production deployment: `6b19869e68242b573782a3ac`.
- Verified deployed commit: `de4f643b221ac2aad31cfd68641b73e8762862dd`.
- Verified deployment state: `ready`.
- Verified deployment includes the `ai-gateway` function.
- Netlify secret scan reported no matches in the deployed files.

Normal development workflow from the local clone:

```bash
cd "$HOME/Documents/VIBE-AI-Creative-Studio/vibe-github-sync"
git add -A
git commit -m "Describe the completed change"
git push origin main
```

A push to `main` triggers the configured Netlify deployment. Check the Netlify deploy status after important changes. Do not use the separate non-Git working folder as the source of truth.

## Product requirements and operating constraints

- Identity preservation is ON by default and remains user-adjustable.
- Users must be able to change hair, wardrobe, lighting, and scene while retaining recognizable facial identity.
- UI must not imply AI generation is available until provider setup and execution are actually verified.
- Do not mark a feature complete until it has been tested.
- Maintain this log for meaningful code changes, integrations, deployments, and verified tests.

## Current product readiness

This is a working prototype, not yet ready for public customer access. It does not yet have:
- User authentication and account separation.
- Persistent cloud project records and media storage.
- Usage quotas, billing controls, and abuse protection.
- Verified end-to-end provider generation tests.

## Prioritized roadmap

### P0 — Establish a dependable baseline
- Keep the GitHub repository as the single source of truth.
- Verify core dashboard navigation, project creation, preset saving, local persistence, and media previews.
- Add or maintain a zero-cost test checklist for UI and gateway status.
- Fix any reproducible build, browser-console, or function errors before adding major features.

### P1 — Persistent project and media foundation
- Design authenticated project records and durable media storage.
- Define project ownership, media metadata, file size/type rules, and retention/deletion behavior.
- Preserve the current local workflow while adding cloud persistence deliberately.

### P2 — Secure multi-user foundation
- Add authentication, authorization, and per-user project isolation.
- Add server-side quotas, request validation, rate limits, and abuse controls before public access.

### P3 — Provider verification and cost controls
- Verify each provider workflow individually with small approved tests when credits/budget are available.
- Record actual provider model, input constraints, output format, latency, and cost.
- Add usage metering and clear user-facing failure/status messages.

### P4 — Customer-ready release
- Complete security, privacy, retention, accessibility, and responsive testing.
- Add billing only after usage metering and provider costs are reliable.
- Conduct a controlled private beta before public launch.

## Immediate next milestone

Complete a no-cost baseline audit of the current app and document any defects. Do not spend provider credits. Use the results to define the first implementation task for persistent project/media storage.


## 2026-12-10 — Agnes Video 2.5 Flash integration

- Added a separate Netlify Function at netlify/functions/agnes-video.mjs; existing ai-gateway.mjs and current fal / ElevenLabs / Sync Labs workflows remain unchanged.
- Added agnes-studio.js and loaded it from index.html.
- Added Agnes Video 2.5 Flash text-to-video and still-image keyframe workflows, 4–12 second duration selection, 720P output, aspect-ratio selection for text-to-video, asynchronous job polling, and completed-video preview/link.
- API credentials are read only from the server-side AGNES_API_KEY environment variable; never place the key in browser code or GitHub.
- Before the first production test, add AGNES_API_KEY to Netlify site vibe-ai-creative-studio2 (Functions/runtime scope, Production and Deploy Previews as needed), then trigger a deploy.
- Agnes API reference: https://github.com/AgnesAI-Labs/skills/tree/main/agnes-ai-models. The Flash model's 720P $0/second rate is documented as a limited-time promotion; confirm current account terms before customer use.
- Status: code committed; deployment and live generation test pending environment-secret configuration.

## 2026-12-10 — Agnes Video panel visibility fix
- Root cause: the production deploy manifest uploaded index.html and serverless functions but omitted the standalone agnes-studio.js asset referenced by index.html. The frontend injection therefore never ran.
- Added a self-contained Agnes Video Studio page at /agnes-video.html with inline frontend logic, removing the dependency on a separately deployed JavaScript asset.
- Uses the existing /.netlify/functions/agnes-video endpoint and AGNES_API_KEY Netlify environment variable. Includes text-to-video and image-to-video, 4–12 second durations, status polling, preview, and MP4 link.
- Deployment and live API-key status remain pending verification.


## 2026-12-10 — Native Video Lab catalog and workflow architecture

- Added a Video Lab navigation item inside the main VIBE dashboard; this is not a separate application or separate destination.
- Added Wan2GP (current project name WanGP), Open-Sora 2.0, the LTX-2 family (LTX-2.5 identified as the current recommended release), and HunyuanVideo to the generation-engine catalog.
- Added Remotion and Hyperframes as composition/rendering tools, not as AI video-generation models.
- Included the existing Agnes Video 2.5 Flash and fal Kling 3 Pro integrations in the catalog so existing and planned capabilities are visible together.
- Added model selection preference in browser localStorage; selecting a model does not trigger a paid request or imply that its runtime is connected.
- Corrected the production build manifest to publish both agnes-studio.js (already referenced by index.html) and video-lab.js.
- Architecture decision: Netlify remains the dashboard/API gateway. Open-weight video models require hosted GPU inference or a separately hosted WanGP runtime; Remotion/Hyperframes require a dedicated render worker. Do not run GPU inference or full browser rendering inside short-lived Netlify Functions.
- Not yet implemented: live WanGP connection, Open-Sora inference endpoint, LTX/Hunyuan hosted model adapters, Remotion render worker, Hyperframes render worker, shared media storage, and automatic provider failover. No paid generation request was submitted as part of this change.
- Reference documentation: WanGP https://wangp.video/ ; Open-Sora https://github.com/hpcaitech/Open-Sora ; LTX-2 https://github.com/Lightricks/LTX-2 ; HunyuanVideo https://github.com/Tencent-Hunyuan/HunyuanVideo ; Remotion https://www.remotion.dev/ ; Hyperframes https://hyperframes.app/ .


## 2026-12-11 — Claude Video Generation Skill
- Added a portable Claude Skill at `skills/vibe-video-generation/` for WanGP/Wan2GP and Open-Sora 2.0.
- Added reference notes for WanGP API/MCP scope, Open-Sora deployment scope, and VIBE's Netlify control-plane/GPU-worker architecture.
- Included asynchronous job lifecycle, idempotency, bounded retries, queue handling, spend ceilings, secrets management, durable output storage, troubleshooting, and implementation reporting.
- Clarified that WanGP's Python/MCP interfaces are not automatically a public hosted REST API and Open-Sora's repository is not a hosted API.
- A Claude-uploadable ZIP package was created separately. This repository commit does not install the skill into the Claude account; upload the ZIP through Claude's Skills interface.
- No GPU host was provisioned, no provider credentials were added, and no paid generation test was submitted. This change adds operating instructions and references only.
