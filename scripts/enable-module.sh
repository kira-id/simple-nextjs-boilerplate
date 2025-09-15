#!/bin/bash

# Generic module enable script
# Usage: ./scripts/enable-module.sh <module-name>

MODULE_NAME=${1:-gamedev}

# Source jq utilities
source ./scripts/jq-utils.sh

# Ensure jq is installed
if ! command -v jq &> /dev/null; then
  if ! install_jq; then
    echo "Error: jq is required but could not be installed."
    exit 1
  fi
fi

# Check if module config exists
MODULE_CONFIG="modules/configs/${MODULE_NAME}.json"
if [ ! -f "$MODULE_CONFIG" ]; then
  echo "❌ Module configuration not found: $MODULE_CONFIG"
  echo "Available modules:"
  ls modules/configs/*.json | xargs -n 1 basename | sed 's/\.json$//'
  exit 1
fi

echo "Enabling module: $MODULE_NAME"

# Ensure logs directory exists for temporary files
mkdir -p logs

# Read module dependencies and extract just the version numbers
if jq -e '.dependencies | length > 0' "$MODULE_CONFIG" > /dev/null; then
  # Build an object of desired deps (name -> version) from module config
  DEPS=$(jq -r '.dependencies | to_entries | map({key: .key, value: .value.version}) | from_entries' "$MODULE_CONFIG")
  echo "Adding dependencies to package.json (preserve existing versions)..."
  # Merge only missing deps; keep existing versions if already present
  jq --argjson deps "$DEPS" '
    .dependencies = (.dependencies // {})
    | .dependencies as $cur
    | .dependencies += ($deps | with_entries(select(.key as $k | ($cur | has($k)) | not)))
  ' package.json > logs/package.json.tmp && mv logs/package.json.tmp package.json
fi

# Read module devDependencies and extract just the version numbers
if jq -e '.devDependencies | length > 0' "$MODULE_CONFIG" > /dev/null; then
  # Build an object of desired devDeps (name -> version) from module config
  DEV_DEPS=$(jq -r '.devDependencies | to_entries | map({key: .key, value: .value.version}) | from_entries' "$MODULE_CONFIG")
  echo "Adding devDependencies to package.json (preserve existing versions)..."
  # Merge only missing devDeps; keep existing versions if already present
  jq --argjson deps "$DEV_DEPS" '
    .devDependencies = (.devDependencies // {})
    | .devDependencies as $cur
    | .devDependencies += ($deps | with_entries(select(.key as $k | ($cur | has($k)) | not)))
  ' package.json > logs/package.json.tmp && mv logs/package.json.tmp package.json
fi

# Generate combined conventions file
echo "Generating combined conventions..."
./scripts/generate-conventions.sh

# Add module to enabled modules list (avoid duplicates)
if ! grep -q "^$MODULE_NAME$" .enabled-modules; then
  echo "$MODULE_NAME" >> .enabled-modules
fi

echo "✅ Module $MODULE_NAME enabled successfully"
