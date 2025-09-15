#!/bin/bash

# Generic module disable script
# Usage: ./scripts/disable-module.sh <module-name>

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

echo "Disabling module: $MODULE_NAME"

# Ensure logs directory exists for temporary files
mkdir -p logs

# Read module dependencies to remove
if jq -e '.dependencies | length > 0' "$MODULE_CONFIG" > /dev/null; then
  DEPS_KEYS=$(jq -r '.dependencies | keys[]' "$MODULE_CONFIG")
  echo "Removing dependencies from package.json..."
  for dep in $DEPS_KEYS; do
    jq --arg dep "$dep" 'del(.dependencies[$dep])' package.json > logs/package.json.tmp && mv logs/package.json.tmp package.json
  done
fi

# Read module devDependencies to remove
if jq -e '.devDependencies | length > 0' "$MODULE_CONFIG" > /dev/null; then
  DEV_DEPS_KEYS=$(jq -r '.devDependencies | keys[]' "$MODULE_CONFIG")
  echo "Removing devDependencies from package.json..."
  for dep in $DEV_DEPS_KEYS; do
    jq --arg dep "$dep" 'del(.devDependencies[$dep])' package.json > logs/package.json.tmp && mv logs/package.json.tmp package.json
  done
fi

# Generate combined conventions file
echo "Generating combined conventions..."
./scripts/generate-conventions.sh

# Remove module from enabled modules list
sed -i "/^$MODULE_NAME$/d" .enabled-modules

echo "✅ Module $MODULE_NAME disabled successfully"
