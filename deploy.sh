#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

DRY_RUN=false
SKIP_BUILD=false

usage() {
  cat <<'EOF'
Usage: ./deploy.sh [OPTIONS]

Build the site and sync dist/ to the remote host via rsync over SSH,
preserving all existing files on the remote host (no --delete).

Options:
  -n, --dry-run     Preview rsync changes without modifying remote files
  --skip-build      Skip 'npm run build' and sync the existing dist/ directory
  -h, --help        Show this help message and exit

Environment overrides:
  SSH_HOST          Remote hostname (default: hiramoto.org)
  SSH_USER          Remote SSH user (default: karlos)
  SSH_PORT          Remote SSH port (optional; uses ~/.ssh/config if unset)
  SSH_TARGET_DIR    Remote destination directory (default: karl.hiramoto.org/)
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -n|--dry-run)
      DRY_RUN=true
      shift
      ;;
    --skip-build)
      SKIP_BUILD=true
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Error: unknown option '$1'" >&2
      usage >&2
      exit 1
      ;;
  esac
done

SSH_HOST="${SSH_HOST:-hiramoto.org}"
SSH_USER="${SSH_USER:-karlos}"
SSH_PORT="${SSH_PORT:-}"
SSH_TARGET_DIR="${SSH_TARGET_DIR:-karl.hiramoto.org/}"

if [[ ! "${SSH_HOST}" =~ ^[A-Za-z0-9][A-Za-z0-9._-]*$ ]]; then
  echo "Error: invalid SSH_HOST value." >&2
  exit 1
fi

if [[ ! "${SSH_USER}" =~ ^[A-Za-z0-9_][A-Za-z0-9._-]*$ ]]; then
  echo "Error: invalid SSH_USER value." >&2
  exit 1
fi

if [[ -n "${SSH_PORT}" ]]; then
  if [[ ! "${SSH_PORT}" =~ ^[1-9][0-9]{0,4}$ ]] || (( 10#${SSH_PORT} < 1 || 10#${SSH_PORT} > 65535 )); then
    echo "Error: invalid SSH_PORT value (must be 1-65535)." >&2
    exit 1
  fi
fi

if [[ ! "${SSH_TARGET_DIR}" =~ ^[A-Za-z0-9._/-]+$ ]] || [[ "${SSH_TARGET_DIR}" == -* ]] || [[ "${SSH_TARGET_DIR}" == *"//"* ]] || [[ "${SSH_TARGET_DIR}" =~ (^|/)\.\.?(/|$) ]]; then
  echo "Error: invalid SSH_TARGET_DIR value." >&2
  exit 1
fi

TRIMMED_DIR="${SSH_TARGET_DIR}"
while [[ "${TRIMMED_DIR}" == */ ]]; do
  TRIMMED_DIR="${TRIMMED_DIR%/}"
done
if [[ -z "${TRIMMED_DIR}" ]]; then
  echo "Error: refusing to deploy directly to '/'." >&2
  exit 1
fi
TARGET_DIR="${TRIMMED_DIR}/"

for cmd in rsync ssh; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "Error: required command '$cmd' is not available on PATH." >&2
    exit 1
  fi
done

if [[ "$SKIP_BUILD" != true ]]; then
  if ! command -v npm >/dev/null 2>&1; then
    echo "Error: required command 'npm' is not available on PATH." >&2
    exit 1
  fi
  npm run build
fi

if [[ ! -f dist/index.html ]]; then
  echo "Error: dist/index.html not found. Run 'npm run build' first." >&2
  exit 1
fi

if [[ -n "$(find dist -type l -print -quit)" ]]; then
  echo "Error: refusing to deploy because dist/ contains symbolic links." >&2
  exit 1
fi

SSH_CMD="ssh -o ConnectTimeout=30"
if [[ -n "${SSH_PORT}" ]]; then
  SSH_CMD+=" -p ${SSH_PORT}"
fi

# Intentionally omit --delete, -l, and -P (--partial) so existing remote files
# are preserved, symlinks are never copied, and interrupted transfers do not leave partial files.
RSYNC_ARGS=(-rtOcvzi --progress --timeout=60 -e "$SSH_CMD")
if [[ "$DRY_RUN" == true ]]; then
  RSYNC_ARGS+=(-n)
fi

rsync "${RSYNC_ARGS[@]}" -- dist/ "${SSH_USER}@${SSH_HOST}:${TARGET_DIR}"
