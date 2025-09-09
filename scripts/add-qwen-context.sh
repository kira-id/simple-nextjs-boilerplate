#!/bin/bash

# Script to add a context file to Qwen settings
# Usage: ./scripts/add-qwen-context.sh <context-file-path>

# Source the jq utilities module
source "$(dirname "$0")/jq-utils.sh"

# Check if jq is installed, install if not
if ! command -v jq &> /dev/null; then
  if ! install_jq; then
    exit 1
  fi
fi

if [ $# -eq 0 ]; then
  echo "Usage: $0 <context-file-path>"
  exit 1
fi

CONTEXT_FILE="$1"

# Check if the context file already exists in settings
if jq -e --arg ctx "$CONTEXT_FILE" '.contextFileName | any(. == $ctx)' .qwen/settings.json > /dev/null; then
  echo "Context file '$CONTEXT_FILE' already exists in Qwen settings"
  exit 0
fi

# Add the context file using jq
jq --arg newContext "$CONTEXT_FILE" '.contextFileName += [$newContext]' .qwen/settings.json > .qwen/settings.json.tmp && mv .qwen/settings.json.tmp .qwen/settings.json

echo "Added '$CONTEXT_FILE' to Qwen context files"