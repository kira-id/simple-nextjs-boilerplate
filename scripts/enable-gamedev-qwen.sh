#!/bin/bash

# Update Qwen settings to include game development conventions when enabled
echo '{
    "contextFileName": ["CONVENTIONS.md", "conventions/game-development.md"]
}' > .qwen/settings.json

echo "✅ Qwen settings updated to include game development conventions"