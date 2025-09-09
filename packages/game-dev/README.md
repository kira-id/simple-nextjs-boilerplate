# Game Development Package

This package contains all the dependencies needed for game development in the Kira4i boilerplate.

## Installation

To enable game development dependencies, run:

```bash
pnpm enable-gamedev
```

To disable (remove) game development dependencies, run:

```bash
pnpm disable-gamedev
```

## Qwen Context Management

When you enable/disable the game development package, the project automatically manages Qwen context files:

- **When enabled**: Qwen includes both `CONVENTIONS.md` and `conventions/game-development.md`
- **When disabled**: Qwen includes only `CONVENTIONS.md`

You can also manually toggle the Qwen context without enabling/disabling the entire package:

```bash
pnpm toggle-qwen-gamedev
```

## Included Libraries

This package includes the following game development libraries:

### Primary Game Engines
- **Phaser 3** - Full-featured 2D game framework
- **Three.js** - 3D library for WebGL

### Alternative Game Libraries
- **PixiJS** - High-performance 2D rendering engine
- **Matter.js** - 2D physics engine

### React Integration
- **react-konva** - 2D canvas library for React
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three/fiber

### Audio
- **use-sound** - Sound effects hook
- **howler.js** - Audio library (included via use-sound)

### Animation & Effects
- **GSAP** - Professional-grade animation library
- **Framer Motion** - React-based animation library

### Utilities
- **stats.js** - Performance monitoring
- **easystarjs** - 2D pathfinding
- **Yuka** - 3D AI and behavior
- **cannon-es** - 3D physics engine
- **three-pathfinding** - Navigation mesh pathfinding for Three.js
- **seedrandom** - Seeded random number generation
- **simplex-noise** - Noise generation for procedural content
- **rot-js** - Roguelike toolkit

## Usage

After enabling the package, you can import any of these libraries in your game components:

```javascript
// For Phaser games
import Phaser from 'phaser';

// For Three.js games
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';

// For audio
import useSound from 'use-sound';

// For animations
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
```

## Conditional Loading

To conditionally load game components only when needed, you can use dynamic imports:

```javascript
// In your Next.js pages or components
const GameComponent = dynamic(
  () => import('../components/GameComponent'),
  { ssr: false }
);
```

This approach ensures game dependencies are only loaded when the game components are actually used.