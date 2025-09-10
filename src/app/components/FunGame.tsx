"use client";
import React, { useEffect, useRef, useState } from "react";

type Sprite = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  char: string;
  good: boolean; // good item or bad (bomb)
};

const EMOJIS_GOOD = ["🍎", "⭐", "💎", "🍪", "🍓", "🧁"];
const EMOJI_BAD = "💣";

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function FunGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [high, setHigh] = useState(0);
  const [paused, setPaused] = useState(false);

  // Player state lives outside RAF to avoid re-render every frame
  const playerRef = useRef({ x: 0, width: 70 });
  const keysRef = useRef({ left: false, right: false });
  const spritesRef = useRef<Sprite[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    // load high score
    try {
      const h = localStorage.getItem("funGameHighScore");
      if (h) setHigh(parseInt(h));
    } catch {}
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 600;
    let height = 360;

    const resize = () => {
      // Keep 5:3 aspect, but responsive to container width
      const parent = canvas.parentElement;
      const maxW = parent ? parent.clientWidth : 600;
      width = Math.min(800, Math.max(320, maxW));
      height = Math.round((width * 3) / 5);
      canvas.width = width;
      canvas.height = height;
      // keep player above bottom
      playerRef.current.x = clamp(playerRef.current.x, 0, width - playerRef.current.width);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    // Input handlers
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keysRef.current.left = true;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keysRef.current.right = true;
      if (e.key.toLowerCase() === "p") setPaused((p) => !p);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keysRef.current.left = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keysRef.current.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    // Simple touch controls
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      playerRef.current.x = clamp(px - playerRef.current.width / 2, 0, width - playerRef.current.width);
    };
    canvas.addEventListener("pointermove", onPointerMove);

    // Game loop
    const spawn = () => {
      const good = Math.random() > 0.18; // mostly good items
      const char = good ? EMOJIS_GOOD[Math.floor(Math.random() * EMOJIS_GOOD.length)] : EMOJI_BAD;
      const size = good ? 28 + Math.random() * 10 : 34; // bombs a bit bigger
      const s: Sprite = {
        x: Math.random() * (width - size),
        y: -size,
        vx: (Math.random() - 0.5) * 20,
        vy: 50 + Math.random() * 60, // base speed
        size,
        char,
        good,
      };
      spritesRef.current.push(s);
    };

    const update = (dt: number) => {
      const player = playerRef.current;
      const moveSpeed = 260;
      if (keysRef.current.left) player.x -= moveSpeed * dt;
      if (keysRef.current.right) player.x += moveSpeed * dt;
      player.x = clamp(player.x, 0, width - player.width);

      // difficulty ramp
      speedRef.current = 1 + Math.min(1.5, score / 100);

      // spawn rate depends on speed
      if (Math.random() < 0.02 * speedRef.current) spawn();

      // update sprites
      spritesRef.current.forEach((s) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt * speedRef.current;
        if (s.x < 0 || s.x + s.size > width) s.vx *= -1;
      });

      // collisions and cleanup
      const ground = height - 40; // player baseline
      const caught: number[] = [];
      spritesRef.current.forEach((s, i) => {
        // Hit player? Check when near ground and horizontally overlapping
        if (s.y + s.size >= ground && s.y + s.size <= ground + 24) {
          const px1 = player.x;
          const px2 = player.x + player.width;
          const sx1 = s.x;
          const sx2 = s.x + s.size;
          if (sx2 >= px1 && sx1 <= px2) caught.push(i);
        }
      });
      if (caught.length) {
        // sort descending so we can splice by index
        caught.sort((a, b) => b - a).forEach((i) => {
          const item = spritesRef.current[i];
          spritesRef.current.splice(i, 1);
          if (item.good) setScore((sc) => sc + 5);
          else setLives((lv) => Math.max(0, lv - 1));
        });
      }

      // remove off-screen items and penalize missed good items slightly
      spritesRef.current = spritesRef.current.filter((s) => {
        if (s.y > height + 50) {
          if (s.good) setScore((sc) => Math.max(0, sc - 1));
          return false;
        }
        return true;
      });
    };

    const draw = () => {
      const ctx2 = ctx;
      ctx2.clearRect(0, 0, width, height);

      // background
      const grd = ctx2.createLinearGradient(0, 0, 0, height);
      grd.addColorStop(0, "#ecfeff");
      grd.addColorStop(1, "#dbeafe");
      ctx2.fillStyle = grd;
      ctx2.fillRect(0, 0, width, height);

      // score/lives
      ctx2.fillStyle = "#0f172a";
      ctx2.font = "16px ui-sans-serif, system-ui, -apple-system";
      ctx2.fillText(`Score: ${score}`, 10, 22);
      ctx2.fillText(`Best: ${Math.max(high, score)}`, 10, 42);
      // lives hearts
      for (let i = 0; i < lives; i++) ctx2.fillText("❤️", width - 24 * (i + 1), 24);

      // player (basket)
      const pY = height - 28;
      const pW = playerRef.current.width;
      const pX = playerRef.current.x;
      ctx2.fillStyle = "#10b981";
      ctx2.fillRect(pX, pY - 6, pW, 8);
      ctx2.fillStyle = "#059669";
      ctx2.fillRect(pX + 4, pY, pW - 8, 10);

      // items
      ctx2.font = "24px serif";
      spritesRef.current.forEach((s) => {
        ctx2.font = `${Math.round(s.size)}px serif`;
        ctx2.fillText(s.char, s.x, s.y);
      });

      if (!running) {
        ctx2.fillStyle = "#0f172acc";
        ctx2.font = "bold 24px ui-sans-serif";
        ctx2.textAlign = "center";
        ctx2.fillText("Catch the goodies, dodge the bombs!", width / 2, height / 2 - 10);
        ctx2.font = "16px ui-sans-serif";
        ctx2.fillText("Press Start or tap to play", width / 2, height / 2 + 20);
        ctx2.textAlign = "left";
      } else if (paused) {
        ctx2.fillStyle = "#0f172acc";
        ctx2.font = "bold 22px ui-sans-serif";
        ctx2.textAlign = "center";
        ctx2.fillText("Paused", width / 2, height / 2);
        ctx2.textAlign = "left";
      }
    };

    const frame = (t: number) => {
      if (!running || paused) {
        draw();
        rafRef.current = requestAnimationFrame(frame);
        return;
      }
      if (lastTimeRef.current == null) lastTimeRef.current = t;
      const dt = Math.min(0.033, (t - lastTimeRef.current) / 1000);
      lastTimeRef.current = t;
      update(dt);
      draw();
      // game over
      if (lives <= 0) {
        setRunning(false);
        setPaused(false);
        setLives(3);
        spritesRef.current = [];
        setHigh((h) => {
          const best = Math.max(h, score);
          try {
            localStorage.setItem("funGameHighScore", String(best));
          } catch {}
          return best;
        });
        setScore(0);
      }
      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, paused, score, lives]);

  const startGame = () => {
    spritesRef.current = [];
    playerRef.current.x = 260;
    lastTimeRef.current = null;
    setLives(3);
    setScore(0);
    setPaused(false);
    setRunning(true);
    
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold">Mini Game: Catch & Dodge</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={startGame}
            className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm hover:bg-emerald-700"
          >
            {running ? "Restart" : "Start"}
          </button>
          <button
            onClick={() => setPaused((p) => !p)}
            disabled={!running}
            className="px-3 py-1.5 rounded-md border text-sm disabled:opacity-50"
          >
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden shadow-lg bg-white">
        <canvas
          ref={canvasRef}
          aria-label="Catch game canvas"
          className="block w-full cursor-crosshair touch-pan-x"
          onClick={() => running ? setPaused((p) => !p) : startGame()}
        />
      </div>
      <p className="mt-3 text-sm text-gray-600">
        Move with ←/→ or A/D, drag/touch on mobile. Press P to pause. You have 3 lives.
      </p>
      
    </div>
  );
}
