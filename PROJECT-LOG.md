

## 2026-12-10 — Agnes Video panel visibility fix
- Diagnosed why the Agnes panel did not appear in the main studio: the production deploy manifest uploaded the changed index.html and serverless functions but did not include the standalone agnes-studio.js asset. The HTML referenced that missing external file, so its UI injection never ran.
- Added a self-contained Agnes Video Studio page at /agnes-video.html with inline frontend logic, so the page does not depend on a separately uploaded JavaScript asset.
- Uses the existing /.netlify/functions/agnes-video endpoint and AGNES_API_KEY Netlify environment variable. Includes text-to-video and image-to-video, 4–12 second durations, status polling, preview, and MP4 link.
- Deployment and live API-key status still require verification after the new deploy.
