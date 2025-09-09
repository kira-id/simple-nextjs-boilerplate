#!/bin/bash

# Check current Qwen settings
echo "Current Qwen context files:"
# Extract context file names using grep and sed
grep -o '"[^"]*"' .qwen/settings.json | grep -v "contextFileName" | tr -d '"'