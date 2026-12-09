# VIBE AI Creative Studio — Project Log

## 2026-12-08 — Prototype 0.3 and Netlify project

### Repository and hosting
- GitHub: https://github.com/monty9772-jpg/vibe_creative_studio_
- Branch: main
- Netlify project: vibe-ai-creative-studio
- Netlify site ID: 21522e46-6667-42e2-8b6d-f2f78420c6e1
- User-confirmed production address: https://vibe-ai-creative-studio2.netlify.app

### Prototype features
- Responsive studio dashboard and navigation.
- Local image, video, and audio preview.
- Identity-preservation control enabled by default.
- Appearance controls for hair, wardrobe, lighting, environment, workflow, and enhancement.
- Production brief preparation and activity log.
- Project creation and reusable appearance presets.
- Browser-local persistence for projects, looks, and activity history using localStorage.
- Temporary source media and object URLs are not persisted.
- Browser-local records do not sync between devices or browsers.

## 2026-12-08 — AI provider gateway committed

### Added to source
- `netlify/functions/ai-gateway.mjs`: server-side gateway. Provider API keys are read only from Netlify environment variables.
- `ai-studio.js`: AI Production panel, provider readiness badges, workflow controls, job polling, and output previews.
- `index.html`: loads the AI Production panel.
- Provider API keys are never placed in browser code.

### Workflows implemented in code
- fal FLUX Pro text-to-image.
- fal FLUX Kontext image editing.
- fal Kling 3 Pro image-to-video.
- ElevenLabs audio isolation.
- ElevenLabs text-to-speech.
- Sync Labs lip-sync using publicly accessible HTTPS video and audio URLs.

## 2026-12-08 — Build and deploy packaging

- Added `scripts/build.mjs` and a minimal `package.json`.
- Updated `netlify.toml` to build the front end into `dist`.
- Configured Netlify Functions in `netlify/functions`, outside the published `dist` directory. This keeps function source files out of the public static deployment and allows Netlify to bundle the function separately.
- For a local production deploy, run `npm run build` (or `npx netlify build`) and then `npx netlify deploy --prod` from the project root.

### Provider setup required
Add these environment variables to the Netlify site:
- `FAL_KEY`
- `ELEVENLABS_API_KEY`
- `SYNC_API_KEY`

No provider credentials have been supplied or configured yet. The gateway reports whether each key is present. Live generation cannot run until the keys are configured.

### Upload and retention limits
- Initial browser-upload workflows limit image/audio source files to 3 MB to stay within serverless request-size limits.
- Lip-sync currently uses public HTTPS media URLs.
- fal requests set `X-Fal-Store-IO: 0` to disable request-history payload storage. This does not by itself guarantee deletion of uploaded/generated CDN media or full zero retention.
- Generated media is returned from provider URLs. A permanent cloud media library and cloud project storage are not yet implemented.

### Important deployment status
- GitHub contains the new gateway, UI, and build packaging.
- The latest code has not yet been deployed with Netlify Functions included.
- A static drag-and-drop deploy is not the deployment method to use for this function-backed build; deploy from the project root with the Netlify CLI or connect GitHub continuous deployment.
- Production deployment and live provider calls are not yet verified.

## Remaining milestones
1. Deploy the latest GitHub commit with Netlify Functions included.
2. Add the three provider API keys as Netlify environment variables.
3. Test image generation, image editing, image-to-video, audio cleanup, text-to-speech, and lip-sync with small sample files.
4. Add direct-to-provider or cloud-storage uploads for large media.
5. Add user authentication, usage limits, billing controls, and persistent project/media storage before public customer access.

## Product requirement
Identity preservation is ON by default and remains user-adjustable. The user must be able to change hair, wardrobe, lighting, and scene while retaining recognizable facial identity. UI controls must not imply that AI generation is available until a provider is actually configured.

## Operating rule
Keep this log updated with each meaningful code change, integration, deployment, and verified test. Do not mark a feature complete until it has been tested.
