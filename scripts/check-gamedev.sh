#!/bin/bash

# Check if the game development package is installed
if grep -q "\"@kira4i/game-dev\": \"file:packages/game-dev\"" package.json; then
  echo "✅ Game development package is enabled"
  echo "🎮 You can now use game development libraries like Phaser, Three.js, etc."
  
  # Show some of the installed game libraries
  echo ""
  echo "Installed game libraries include:"
  echo "  • Phaser 3 (2D game engine)"
  echo "  • Three.js (3D library)"
  echo "  • PixiJS (2D rendering engine)"
  echo "  • Matter.js (2D physics engine)"
  echo "  • react-konva (React canvas library)"
  echo "  • @react-three/fiber (React Three.js renderer)"
  echo "  • And many more..."
  
  echo ""
  echo "See @conventions/game-development.md for usage guidelines."
  
  # Check if Qwen settings need to be updated
  if ! grep -q "conventions/game-development.md" .qwen/settings.json; then
    echo ""
    echo "💡 Qwen settings do not include game development conventions."
    echo "   Run 'bash scripts/enable-gamedev-qwen.sh' to update Qwen settings."
  fi
else
  echo "❌ Game development package is not enabled"
  echo "💡 To enable it, run: pnpm enable-gamedev"
  
  # Check if Qwen settings need to be updated
  if grep -q "conventions/game-development.md" .qwen/settings.json; then
    echo ""
    echo "💡 Qwen settings include game development conventions."
    echo "   Run 'bash scripts/disable-gamedev-qwen.sh' to update Qwen settings."
  fi
fi