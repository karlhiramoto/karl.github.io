<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/fa44b9aa-541b-40e7-bf89-d95d27bef189

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

# karl.github.io

# personal site

## Deployment

Pushing to `main` (or triggering the **Deploy Site** workflow manually via `workflow_dispatch`) builds `dist/` and deploys to **GitHub Pages** (`deploy`) using `actions/deploy-pages`.

### Local Manual Deploy

To deploy `karl.hiramoto.org` manually via SSH/rsync:

```bash
./deploy.sh             # Build and sync to karlos@hiramoto.org:karl.hiramoto.org/
./deploy.sh --dry-run   # Preview rsync changes without modifying remote files
./deploy.sh --skip-build
```

`deploy.sh` honors the `SSH_HOST` (default `hiramoto.org`), `SSH_USER` (default `karlos`), `SSH_PORT` (optional; defaults to `~/.ssh/config`), and `SSH_TARGET_DIR` (default `karl.hiramoto.org/`) environment overrides. It omits `--delete`, `-l` (symlinks), and `--partial`, and rejects `SSH_TARGET_DIR` values containing `.` or `..` segments, leading `-`, `//`, or `~` (and refuses `/` alone).
