#!/bin/bash

# Check current Qwen settings
echo "Current Qwen context files:"
grep -o '"[^"]*"' .qwen/settings.json | tr -d '"'