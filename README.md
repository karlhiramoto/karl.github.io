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

Pushing to `main` (or triggering the **Deploy Site** workflow manually via `workflow_dispatch`) runs two deployment jobs in parallel after building `dist/`:

1. **GitHub Pages** (`deploy`) — publishes `./dist` using `actions/deploy-pages@v4`.
2. **SSH / rsync** (`deploy-ssh`) — syncs `./dist/` to `karlos@hiramoto.org:karl.hiramoto.org/` using `rsync` over SSH without `--delete`, so existing files on the remote host are preserved.

### One-Time GitHub Actions Setup

The `deploy-ssh` job targets the `ssh-deploy` GitHub Environment so you can restrict deployments to `main` (and optionally require reviewers) under **Settings → Environments → `ssh-deploy`**.

Add these secrets under **Settings → Environments → `ssh-deploy` → Environment secrets** (or as **Repository secrets**):

| Secret | Description |
| :--- | :--- |
| `SSH_PRIVATE_KEY` | Dedicated Ed25519 private key whose restricted public key is in `~/.ssh/authorized_keys` on the server |
| `SSH_KNOWN_HOSTS` | Verified SSH host key entry for `hiramoto.org` |

Example setup commands:

```bash
# 1. Generate a dedicated deploy key (no passphrase for CI)
ssh-keygen -t ed25519 -C "github-actions-karl-site" -f ~/.ssh/karl_site_deploy -N ""

# 2. Add the public key to ~/.ssh/authorized_keys on the server with restrictions.
#    NEVER scope rrsync to your home directory (/home/karlos), since write access
#    there would allow overwriting ~/.ssh/authorized_keys.
#    If 'rrsync' is installed, use a dedicated non-home parent directory (e.g., /home/karlos/www
#    or /var/www) with SSH_TARGET_DIR kept relative to that directory (e.g., karl.hiramoto.org/):
#      command="rrsync -wo -no-del -munge /var/www",restrict <public-key>
#    Otherwise, at minimum prefix the authorized_keys line with:
#      restrict <public-key>
cat ~/.ssh/karl_site_deploy.pub

# 3. Capture the server's host key into a temp file (pass -p <port> if SSH_PORT != 22)
KNOWN_HOSTS_TMP="$(mktemp)"
ssh-keyscan -H hiramoto.org > "$KNOWN_HOSTS_TMP"

# 4. Verify the fingerprint against the server's host key from a trusted SSH session before saving
ssh-keygen -lf "$KNOWN_HOSTS_TMP"

# 5. Upload secrets via GitHub CLI to the ssh-deploy environment (create it first under
#    Settings -> Environments). Repository-level secrets also work as a fallback, though
#    environment-scoped secrets restrict access to jobs targeting ssh-deploy.
gh secret set --env ssh-deploy SSH_PRIVATE_KEY < ~/.ssh/karl_site_deploy
gh secret set --env ssh-deploy SSH_KNOWN_HOSTS < "$KNOWN_HOSTS_TMP"
rm -f "$KNOWN_HOSTS_TMP" # remove even if an earlier command failed or was aborted
```

Optional **Repository variables** (under **Settings → Secrets and variables → Actions → Variables**):

| Variable | Default |
| :--- | :--- |
| `SSH_HOST` | `hiramoto.org` |
| `SSH_USER` | `karlos` |
| `SSH_PORT` | `22` |
| `SSH_TARGET_DIR` | `karl.hiramoto.org/` |

### Local Manual Deploy

```bash
./deploy.sh             # Build and sync to karlos@hiramoto.org:karl.hiramoto.org/
./deploy.sh --dry-run   # Preview rsync changes without modifying remote files
./deploy.sh --skip-build
```

`deploy.sh` honors the same `SSH_HOST`, `SSH_USER`, `SSH_PORT` (optional; defaults to `~/.ssh/config`), and `SSH_TARGET_DIR` environment overrides. Both CI and `deploy.sh` omit `--delete`, `-l` (symlinks), and `--partial`, and reject `SSH_TARGET_DIR` values containing `.` or `..` segments, leading `-`, `//`, or `~` (and refuse `/` alone).
