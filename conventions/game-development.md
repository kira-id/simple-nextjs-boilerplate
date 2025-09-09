# Game Development Conventions

## Overview
This document provides guidelines and conventions for building games using our technology stack. It focuses on recommended libraries, project structure, and best practices for game development within our Next.js/React ecosystem.

## Core Values (Mandatory)
These core values from our client-side game development experience are essential and must be followed:

1. **Mobile-friendly**: Design with both keyboard and touch controls. Plan for vertical play orientation.
2. **Clear borders**: Ensure obvious level edges or implement clamped camera views.
3. **No placeholders**: Remove any fake or dead asset paths. Use real assets or procedural generation.
4. **Correct collisions**: Hitboxes must precisely match visual representations.
5. **Resolution & aspect**: Plan layout and scaling together for consistent experience across devices.

## Core Game Libraries

### Primary Game Engines
- **Phaser 3** - Full-featured 2D game framework for Canvas and WebGL
  - Use for 2D games with physics, animations, and audio
  - Rich plugin ecosystem for extensions
  - Good performance for browser-based games
- **Three.js** - 3D library for WebGL
  - Use for 3D games and experiences
  - Works well with React via `@react-three/fiber`

### Engine Choice Guidelines
- **Pure 2D games**: Use Phaser 3
- **Any 3D elements**: Use Three.js (Phaser allowed for HUD overlays)
- **Hybrid games**: Combine both as needed (Phaser for UI/HUD, Three.js for 3D elements)

### Alternative Game Libraries
- **PixiJS** - 2D rendering engine using WebGL
  - High-performance 2D graphics
  - Good for particle effects and animations
- **Matter.js** - 2D physics engine
  - Use when complex physics are needed
  - Works well with Phaser or standalone

## Asset Creation Guidelines
Following our client-side conventions, these asset creation rules are mandatory:

1. **No data URLs**: Never use `data:image/png` as URLs
2. **No placeholders**: Never use placeholder assets or fake paths
3. **Real assets only**: Use either real CDN images or procedurally generated assets
4. **Procedural generation**: When assets are missing, implement procedural generation

## Generated Visuals
When assets are not available, use these engine-specific approaches:

- **Phaser 3**: Use Phaser Graphics API for 2D shapes and visuals
- **Three.js**: Use built-in geometries (BoxGeometry, SphereGeometry, etc.) for 3D objects
- **React Konva**: Use built-in shape components for 2D canvas elements

## Asset Loading in React/Next.js
- Use Next.js Image component for static game assets when possible
- Implement lazy loading for non-critical assets
- Preload critical assets during game initialization
- Use Supabase storage for user-generated content or dynamic assets

## React Integration Libraries

### Game State Management
- **Zustand** - Lightweight state management (already in use)
  - Perfect for game state like player stats, inventory, etc.
  - Use Immer for complex nested state updates (already in use)

### Canvas/React Integration
- **react-konva** - For 2D canvas games with React
  - Declarative canvas components
  - Good performance with virtual DOM diffing
- **@react-three/fiber** - For 3D games with React and Three.js
  - Declarative Three.js components
  - Suspense integration for asset loading

### Asset Loading
- **@loadable/component** - For dynamic imports of game assets
  - Code splitting for levels, characters, etc.
- **use-sound** - For game audio effects
  - Simple sound effect management
  - Integration with Howler.js under the hood

## Supplemental Libraries
Based on our client-side conventions, these libraries are recommended for specific game functionalities. To install all of these libraries at once, use our game development package (see `@conventions/game-dev-package.md`):

### Audio
- **howler.js** - Audio library for playback (via use-sound hook)
- **Tone.js** - Web Audio framework for audio generation

### Animation & Effects
- **GSAP** - Professional-grade animation library
- **Framer Motion** - React-based animation library (preferred for UI animations)

### Utilities
- **stats.js** - Performance monitoring
- **lil-gui** - Debug UI controls
- **easystar.js** - 2D pathfinding
- **Yuka** - 3D AI and behavior
- **cannon-es** - 3D physics engine
- **three-pathfinding** - Navigation mesh pathfinding for Three.js
- **seedrandom** - Seeded random number generation
- **simplex-noise** - Noise generation for procedural content
- **rot-js** - Roguelike toolkit

## Import Management
For client-side games, use pinned ESM versions via import maps. In our React/Next.js environment:

1. **Preferred approach**: Install libraries via our game development package (`pnpm enable-gamedev`)
2. **Alternative**: Use dynamic imports for CDN versions when needed
3. **Pinning**: Always pin specific versions to ensure consistency

Example import map approach for client-side modules:
```html
<script type="importmap">
{
  "imports": {
    "phaser": "https://esm.sh/phaser@3.80.0",
    "three": "https://esm.sh/three@0.180.0",
    "howler": "https://esm.sh/howler@2.2.4"
  }
}
</script>
```

In React/Next.js, use standard imports after enabling the game development package:
```typescript
import Phaser from 'phaser';
import * as THREE from 'three';
```

## Game-Specific State Management

### Structure
```
src/lib/game/
├── state/           # Game state management
│   ├── useGameState.ts
│   ├── usePlayerState.ts
│   └── useWorldState.ts
├── engine/          # Game engine integration
│   ├── phaser.config.ts
│   └── game.utils.ts
├── assets/          # Game assets management
│   ├── sounds.ts
│   └── sprites.ts
└── hooks/           # Custom game hooks
    ├── useGameLoop.ts
    └── useInputHandler.ts
```

### Game State Patterns
1. Use Zustand for global game state (player stats, inventory, game progress)
2. Use React Context for session-scoped state (current level, game settings)
3. Keep component state for UI-related game elements (menus, HUD)
4. Use Immer for complex nested state updates (world maps, entity collections)

## Performance Optimization

### Rendering
1. Use `requestAnimationFrame` for game loops
2. Implement object pooling for frequently created/destroyed objects
3. Use spatial partitioning for collision detection in large worlds
4. Optimize draw calls by batching similar objects

### Asset Management
1. Preload assets during loading screens
2. Use compressed textures for WebGL games
3. Implement lazy loading for non-critical assets
4. Cache assets in localStorage when appropriate

### React Integration
1. Use `React.memo` for game entities that render frequently
2. Separate UI state from game state to prevent unnecessary re-renders
3. Use `useCallback` for event handlers in game loops
4. Consider using Web Workers for heavy calculations

### Mobile Performance
Following our client-side conventions, optimize for mobile performance:

1. **Frame Rate**: Maintain 60 FPS on high-end devices, 30 FPS minimum on older devices
2. **Memory**: Monitor memory usage to prevent crashes on mobile devices
3. **Battery**: Minimize CPU/GPU usage to preserve battery life
4. **Assets**: Use appropriately sized textures for different device resolutions
5. **Features**: Gate heavy features behind capability detection for mobile

### Next.js Specific Optimizations
1. Use `dynamic` imports with `ssr: false` for client-only game components
2. Implement proper loading states for game initialization
3. Use `Image` component for static game assets
4. Optimize bundle size by code-splitting game logic
5. Leverage Next.js caching for static game data

## Project Structure for Games

### File Organization
```
src/
├── app/
│   └── games/
│       ├── [gameId]/
│       │   ├── page.tsx        # Game page
│       │   ├── components/     # Game-specific components
│       │   └── hooks/          # Game-specific hooks
├── components/
│   └── games/                  # Shared game components
│       ├── GameCanvas.tsx
│       ├── GameUI.tsx
│       └── HUD/
├── lib/
│   └── game/                   # Game engine and state
└── public/
    └── games/                  # Game assets
        ├── [gameId]/
        │   ├── sprites/
        │   ├── sounds/
        │   └── levels/
```

## Game Loop Implementation

### Recommended Pattern
```typescript
// useGameLoop.ts
import { useEffect, useRef } from 'react'

export const useGameLoop = (callback: (deltaTime: number) => void) => {
  const frameRef = useRef<number>()
  const lastTimeRef = useRef<number>()

  const loop = (time: number) => {
    if (lastTimeRef.current !== undefined) {
      const deltaTime = (time - lastTimeRef.current) / 1000
      callback(deltaTime)
    }
    lastTimeRef.current = time
    frameRef.current = requestAnimationFrame(loop)
  }

  useEffect(() => {
    frameRef.current = requestAnimationFrame(loop)
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [])
}
```

## Common Errors and Best Practices

### Class Initialization Order (Phaser)
When using Phaser with React, be careful about class declaration order:

⚠️ **Error**: "Uncaught ReferenceError: Cannot access 'GameScene' before initialization"

**Why it happens**: 
- `class` declarations are not hoisted
- Referencing `GameScene` before its definition
- Circular module imports delaying initialization

**Solution**:
- Define/export `class GameScene` before any code that references it
- Move shared pieces to separate modules to avoid circular imports
- In Phaser, declare scenes only after class definitions

```typescript
// Good: define before use
import Phaser from 'phaser';

class GameScene extends Phaser.Scene {
  constructor() {
    super('game');
  }
  
  create() {
    this.add.text(10, 10, 'OK');
  }
}

// Declare config after class definition
const config = {
  type: Phaser.AUTO,
  scene: [GameScene]
};

const game = new Phaser.Game(config);
```

### React Integration Best Practices
1. **Component Lifecycle**: Ensure proper cleanup of game instances in useEffect
2. **State Management**: Separate game state from UI state to prevent unnecessary re-renders
3. **Performance**: Use React.memo for game entities that don't need frequent updates
4. **Refs**: Use useRef for direct access to game objects without triggering re-renders

## Input Handling

### Best Practices
1. Use keyboard event listeners for desktop games
2. Implement touch controls for mobile games
3. Normalize input across different devices
4. Debounce or throttle input events when necessary

### Mobile-Friendly Controls
Following our client-side conventions, all games must be mobile-friendly:

1. **Touch Controls**: Implement virtual joysticks or buttons for mobile
2. **Keyboard Support**: Maintain keyboard support for desktop
3. **Vertical Play**: Design layouts that work well in vertical orientation
4. **Responsive UI**: Ensure controls resize appropriately on different screens
5. **Gestures**: Implement swipe and pinch gestures where appropriate

### Device Adaptation
- Detect touch capabilities and adapt UI accordingly
- Adjust control schemes based on device orientation
- Optimize for both portrait and landscape modes
- Test on multiple device sizes during development

### Example Implementation
```typescript
// useInputHandler.ts
import { useEffect } from 'react'

export const useInputHandler = (callbacks: Record<string, () => void>) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (callbacks[e.key]) {
        callbacks[e.key]()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [callbacks])
}
```

## Audio Implementation

### Guidelines
1. Use Web Audio API for complex audio manipulation
2. Implement audio sprites for better performance
3. Provide audio toggle in game settings
4. Handle audio context suspension/resume for browser policies

## Storage and Persistence

### Local Storage
1. Save game progress in localStorage
2. Use Supabase for multiplayer game state (already available)
3. Implement save states with versioning for backward compatibility

### Cloud Storage
1. Use Supabase for user accounts and leaderboards
2. Store game assets in Supabase storage when appropriate
3. Implement real-time features with Supabase Realtime

## Testing

### Game Logic Testing
1. Unit test game mechanics with Jest
2. Mock game loops for predictable testing
3. Test edge cases in game state transitions

### Performance Testing
1. Monitor frame rate during development
2. Test on different devices and browsers
3. Profile memory usage to prevent leaks

## Accessibility

### Guidelines
1. Provide keyboard navigation for all game controls
2. Include options for colorblind players
3. Support screen readers for UI elements
4. Implement adjustable game speed settings

## Deployment

### Optimization
1. Minify and compress game assets
2. Use CDN for static assets
3. Implement service workers for offline play
4. Consider server-side rendering for landing pages

### Distribution
1. Package games as standalone PWA when appropriate
2. Optimize for mobile browsers
3. Consider platforms like Itch.io or Steam for distribution