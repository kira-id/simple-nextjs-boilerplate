#!/bin/bash

# Script to add layout and page context files to Qwen settings

./scripts/add-qwen-context.sh "src/app/layout.tsx"
./scripts/add-qwen-context.sh "src/app/page.tsx"

echo "✅ Added layout and page context files to Qwen settings"