# Game Development Package Usage

## Overview
This document explains how to enable and use the game development package in your Kira4i project.

## Enabling Game Development Dependencies

To enable game development dependencies, run:

```bash
pnpm enable-gamedev
```

This command will install the `@kira4i/game-dev` package as a dev dependency, which includes all the libraries mentioned in the game development conventions.

## Disabling Game Development Dependencies

To remove game development dependencies, run:

```bash
pnpm disable-gamedev
```

This command will remove the `@kira4i/game-dev` package, reducing the project's dependencies when game development is not needed.

## Conditional Usage

The game development package is designed to be conditionally included in projects. This approach:

1. Keeps the base project lightweight for non-game applications
2. Provides a standardized set of game development libraries when needed
3. Allows for easy enabling/disabling based on project requirements

## Project Structure

```
packages/
└── game-dev/
    ├── package.json      # Game development dependencies
    └── README.md         # Usage instructions
```

## Best Practices

1. **Enable only when needed**: Only enable the game development package when you're actually building games
2. **Use dynamic imports**: For better performance, use dynamic imports for game components
3. **Follow conventions**: Adhere to the guidelines in `@conventions/game-development.md`
4. **Tree shaking**: Import only the specific modules you need from large libraries

## Example Usage

After enabling the package, you can start using game libraries in your components:

```typescript
// Example Phaser component
import Phaser from 'phaser';

class GameScene extends Phaser.Scene {
  // Game implementation
}

const config = {
  type: Phaser.AUTO,
  scene: [GameScene]
};

const game = new Phaser.Game(config);
```

```typescript
// Example Three.js component with React Three Fiber
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

function GameScene() {
  return (
    <Canvas>
      <Stars />
      <OrbitControls />
    </Canvas>
  );
}
```