#!/bin/bash

# Update Qwen settings to exclude game development conventions when disabled
echo '{
    "contextFileName": ["CONVENTIONS.md"]
}' > .qwen/settings.json

echo "✅ Qwen settings updated to exclude game development conventions"