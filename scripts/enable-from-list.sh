#!/bin/bash

# Enable all modules listed in .enabled-modules (one per line)
# Skips empty lines and comments beginning with '#'.

set -euo pipefail

LIST_FILE=".enabled-modules"

if [ ! -f "$LIST_FILE" ]; then
  echo "No $LIST_FILE file found; nothing to enable."
  exit 0
fi

enabled=0
while IFS= read -r line || [ -n "$line" ]; do
  mod="${line%%#*}"   # strip comments
  mod="${mod//[$'\t\r\n ']}" # trim whitespace
  if [ -z "$mod" ]; then
    continue
  fi
  echo "Ensuring module enabled: $mod"
  bash scripts/enable-module.sh "$mod"
  enabled=1
done < "$LIST_FILE"

if [ "$enabled" -eq 0 ]; then
  echo "No modules listed in $LIST_FILE. Enabling default module."
  bash scripts/enable-module.sh "default"
fi

exit 0

