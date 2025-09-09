#!/bin/bash

# Script to remove a context file from Qwen settings
# Usage: ./scripts/remove-qwen-context.sh <context-file-path>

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

# Check if the context file exists in settings
if ! jq -e --arg ctx "$CONTEXT_FILE" '.contextFileName | any(. == $ctx)' .qwen/settings.json > /dev/null; then
  echo "Context file '$CONTEXT_FILE' does not exist in Qwen settings"
  exit 0
fi

# Remove the context file using jq
jq --arg removeContext "$CONTEXT_FILE" '.contextFileName |= map(select(. != $removeContext))' .qwen/settings.json > .qwen/settings.json.tmp && mv .qwen/settings.json.tmp .qwen/settings.json

echo "Removed '$CONTEXT_FILE' from Qwen context files"