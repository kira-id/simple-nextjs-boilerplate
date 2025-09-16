#!/usr/bin/env bash

set -euo pipefail

# vercel-deploy.sh
#
# One-command deploy to Vercel using the Vercel CLI.
# - Defaults to a production deploy (build locally, then deploy prebuilt output).
# - Supports preview deploys with --preview.
# - Works with pnpm/yarn/npm; uses pnpm if available.
# - Uses existing .vercel/project.json when present, otherwise runs `vercel pull`.
#
# Required for non-interactive runs:
#   - VERCEL_TOKEN
#   - VERCEL_ORG_ID (first time, or for CI)
#   - VERCEL_PROJECT_ID (first time, or for CI)
#
# Examples:
#   VERCEL_TOKEN=... ./scripts/vercel-deploy.sh           # prod
#   VERCEL_TOKEN=... ./scripts/vercel-deploy.sh --preview  # preview

CWD="."
SCOPE_FLAG=""
PROD_DOMAIN=""

while [[ $# -gt 0 ]]; do
  case $1 in
    --cwd)
      CWD="$2"
      shift 2
      ;;
    --scope)
      SCOPE_FLAG="--scope $2"
      shift 2
      ;;
    --prod-domain)
      PROD_DOMAIN="$2"
      shift 2
      ;;
    --preview|--no-yes)
      # Keep existing args
      break
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

cd "$CWD"

if [ "${CI:-}" = "true" ]; then
  set -x
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is required. Install Node 18+ first." >&2
  exit 1
fi

# Choose runner for Vercel CLI without requiring global install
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

ENVIRONMENT="production"
DEPLOY_FLAG="--prod"
YES_FLAG="--yes"

for arg in "$@"; do
  case "$arg" in
    --preview)
      ENVIRONMENT="preview"
      DEPLOY_FLAG="" # no --prod for preview
      shift
      ;;
    --no-yes)
      YES_FLAG=""
      shift
      ;;
    *) ;;
  esac
done

if [ -z "${VERCEL_TOKEN:-}" ]; then
  echo "Error: VERCEL_TOKEN is not set. Generate one at https://vercel.com/account/tokens and export it." >&2
  exit 1
fi

# If .vercel/project.json is missing, try to pull project linkage non-interactively.
if [ ! -f .vercel/project.json ]; then
  if [ -z "${VERCEL_ORG_ID:-}" ] || [ -z "${VERCEL_PROJECT_ID:-}" ]; then
    echo "\nLink required: missing .vercel/project.json and VERCEL_ORG_ID/VERCEL_PROJECT_ID not provided." >&2
    echo "Either set VERCEL_ORG_ID and VERCEL_PROJECT_ID or run: pnpm dlx vercel link" >&2
    exit 1
  fi
  echo "Linking project with 'vercel pull' for $ENVIRONMENT..."
  VERCEL_ORG_ID="${VERCEL_ORG_ID}" \
  VERCEL_PROJECT_ID="${VERCEL_PROJECT_ID}" \
  run_vercel pull ${YES_FLAG} --environment="$ENVIRONMENT" --token "$VERCEL_TOKEN" $SCOPE_FLAG
fi

# Optional: install deps for local build (vercel build runs your framework build)
PKG_MANAGER="pnpm"
if command -v pnpm >/dev/null 2>&1; then
  PKG_MANAGER="pnpm"
elif command -v yarn >/dev/null 2>&1; then
  PKG_MANAGER="yarn"
elif command -v npm >/dev/null 2>&1; then
  PKG_MANAGER="npm"
else
  echo "Error: No package manager found (pnpm, yarn, or npm)." >&2
  exit 1
fi

echo "Installing dependencies with $PKG_MANAGER..."
if [ "$PKG_MANAGER" = "pnpm" ]; then
  pnpm install --frozen-lockfile
elif [ "$PKG_MANAGER" = "yarn" ]; then
  yarn install --frozen-lockfile || yarn install
else
  npm ci || npm install
fi

echo "Building with Vercel (local prebuild)..."
BUILD_FLAGS="--token $VERCEL_TOKEN $SCOPE_FLAG"
if [ "$ENVIRONMENT" = "production" ]; then
  BUILD_FLAGS="$BUILD_FLAGS --prod"
fi
echo "Running: vercel build $BUILD_FLAGS"
BUILD_OUTPUT=$(run_vercel build $BUILD_FLAGS 2>&1)
BUILD_EXIT_CODE=$?
echo "Build output:"
echo "$BUILD_OUTPUT"
if [ $BUILD_EXIT_CODE -ne 0 ]; then
  echo "Build failed with exit code $BUILD_EXIT_CODE" >&2
  exit $BUILD_EXIT_CODE
fi

echo "Deploying prebuilt output to Vercel ($ENVIRONMENT)..."
echo "Running: vercel deploy --prebuilt ${DEPLOY_FLAG} ${YES_FLAG} --token *** $SCOPE_FLAG"
DEPLOY_OUTPUT=$(run_vercel deploy --prebuilt ${DEPLOY_FLAG} ${YES_FLAG} --token "$VERCEL_TOKEN" $SCOPE_FLAG 2>&1)
DEPLOY_EXIT_CODE=$?
echo "Deploy output:"
echo "$DEPLOY_OUTPUT"
if [ $DEPLOY_EXIT_CODE -ne 0 ]; then
  echo "Deploy failed with exit code $DEPLOY_EXIT_CODE" >&2
  exit $DEPLOY_EXIT_CODE
fi

# Get the production URL after deploy
if [ "$ENVIRONMENT" = "production" ]; then
  DEPLOY_URL=$(run_vercel ls --token "$VERCEL_TOKEN" $SCOPE_FLAG 2>/dev/null | awk '/Yes/ {print $NF; exit}')
  if [ -n "$DEPLOY_URL" ]; then
    DEPLOY_HOST="${DEPLOY_URL#https://}"
    echo "✓ Production deployment ready: https://${DEPLOY_HOST}"
    if [ -n "$PROD_DOMAIN" ]; then
      echo "Aliasing to ${PROD_DOMAIN} …"
      if run_vercel alias set --token "$VERCEL_TOKEN" $SCOPE_FLAG "${DEPLOY_HOST}" "${PROD_DOMAIN}" >/dev/null 2>&1; then
        echo "✓ Aliased: https://${PROD_DOMAIN}"
      else
        echo "⚠️  Alias failed. Ensure the domain is added to the Vercel project and DNS is configured."
      fi
    fi
  else
    echo "WARNING: Could not parse deployment URL after deploy." >&2
  fi
fi

echo "Done."

