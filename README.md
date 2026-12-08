# VIBE AI Creative Studio — Prototype 0.2

A separate, local-first starter application for the VIBE AI Creative Studio concept.

## What works
- Responsive creative studio dashboard and navigation.
- Local photo, video, and audio preview. Files are not uploaded.
- Facial identity preservation enabled by default.
- Hair, wardrobe, lighting, environment, workflow, and enhancement controls.
- Session-only appearance presets, project creation, and activity log.
- Production brief preparation.

## Not connected yet
- No text-to-video, image-to-video, or video-to-video rendering provider.
- No AI wardrobe/hair transformation, relighting, or background replacement.
- No transcription or singing lip-sync engine.
- No cloud database, account system, or persistent media storage.
- No generation API keys. This prototype cannot incur AI generation charges.

These limits are intentional. The interface must not imply AI rendering is available before a provider is integrated and tested.

## Deploy to Netlify
Import this repository as a new, separate Netlify site. Set the publish directory to the repository root (.) and leave the build command blank. Do not add API keys to frontend JavaScript. Provider credentials belong in server-side environment variables and serverless functions.

## Next milestone
Verify provider API availability, output quality, current pricing, and rights/usage terms. Implement and test server-side integrations one at a time.