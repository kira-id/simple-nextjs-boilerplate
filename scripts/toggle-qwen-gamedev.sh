#!/bin/bash

# Toggle Qwen settings for game development conventions
if grep -q "conventions/game-development.md" .qwen/settings.json; then
  # Remove game development conventions from Qwen settings
  bash scripts/disable-gamedev-qwen.sh
  echo "🎮 Qwen context switched to default (without game development conventions)"
else
  # Add game development conventions to Qwen settings
  bash scripts/enable-gamedev-qwen.sh
  echo "🎮 Qwen context switched to game development mode (with game development conventions)"
fi

echo ""
echo "Current Qwen context files:"
grep -o '"[^"]*"' .qwen/settings.json | tr -d '"'