'use client';

import { useEffect, useRef } from 'react';
import Phaser from 'phaser';

class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // No assets to preload for this simple example
  }

  create() {
    // Create a simple bouncing ball using graphics
    const ball = this.add.circle(400, 300, 20, 0xff0000);
    this.physics.add.existing(ball);
    ball.body.setBounce(1);
    ball.body.setVelocity(100, 200);
    ball.body.setCollideWorldBounds(true);

    // Add some text
    this.add.text(10, 10, 'Simple Phaser Game: Bouncing Ball', { fontSize: '20px', fill: '#ffffff' });
  }
}

export default function HomePage() {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && !gameRef.current) {
      const config: Phaser.Types.Core.PhaserConfig = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: containerRef.current,
        physics: {
          default: 'arcade',
          arcade: {
            gravity: { y: 0 },
            debug: false
          }
        },
        scene: [GameScene]
      };

      gameRef.current = new Phaser.Game(config);
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <main>
      <div ref={containerRef} />
    </main>
  );
}
