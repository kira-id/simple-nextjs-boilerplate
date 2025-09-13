#!/usr/bin/env bash
set -euo pipefail

# vercel-pull.sh
# Non-interactively links the local folder to an existing Vercel project
# and fetches environment variables for the specified environment.
#
# Required env:
#   - VERCEL_TOKEN
#   - VERCEL_ORG_ID
#   - VERCEL_PROJECT_ID
# Optional:
#   - ENVIRONMENT (production|preview|development) default: production

ENVIRONMENT="${ENVIRONMENT:-production}"

if [ -z "${VERCEL_TOKEN:-}" ] || [ -z "${VERCEL_ORG_ID:-}" ] || [ -z "${VERCEL_PROJECT_ID:-}" ]; then
  echo "Error: VERCEL_TOKEN, VERCEL_ORG_ID and VERCEL_PROJECT_ID must be set." >&2
  exit 1
fi

run_vercel() {
  if command -v pnpm >/dev/null 2>&1; then
    pnpm dlx vercel@latest "$@"
  elif command -v npx >/dev/null 2>&1; then
    npx --yes vercel@latest "$@"
  else
    echo "Error: pnpm or npx is required to run the Vercel CLI." >&2
    exit 1
  fi
}

VERCEL_ORG_ID="$VERCEL_ORG_ID" \
VERCEL_PROJECT_ID="$VERCEL_PROJECT_ID" \
run_vercel pull --yes --environment="$ENVIRONMENT" --token "$VERCEL_TOKEN"

echo "Linked and pulled env for $ENVIRONMENT."

