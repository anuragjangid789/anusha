import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart } from 'lucide-react';

/**
 * Interactive HTML5 Canvas scratch-off overlay.
 * Uses `destination-out` compositing for smooth 60fps finger/mouse scratching,
 * and calls `onComplete` once >= 45% of the surface is revealed.
 */
export function ScratchCard({ isRevealed, onComplete, children }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);
  const completedRef = useRef(isRevealed);
  const [hasStartedScratch, setHasStartedScratch] = useState(false);

  useEffect(() => {
    completedRef.current = isRevealed;
  }, [isRevealed]);

  // Draw the pastel rose-pink scratch foil onto the canvas
  useEffect(() => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Rich pastel rose metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#FBCFE8');
    grad.addColorStop(0.45, '#F472B6');
    grad.addColorStop(1, '#F9A8D4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Soft diagonal sheen stripes
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 249, 251, 0.25)';
    ctx.lineWidth = 10;
    for (let x = -height; x < width + height; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.75, height);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle polka dots for texture
    ctx.fillStyle = 'rgba(255, 249, 251, 0.22)';
    for (let y = 16; y < height; y += 26) {
      for (let x = 16; x < width; x += 26) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [isRevealed]);

  const checkScratchProgress = () => {
    if (completedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    let sampledPixels = 0;

    // Sample every 12th pixel's alpha channel for fast O(1)-feel checking
    const step = 4 * 12;
    for (let i = 3; i < data.length; i += step) {
      sampledPixels += 1;
      if (data[i] < 40) {
        transparentPixels += 1;
      }
    }

    if (sampledPixels > 0 && transparentPixels / sampledPixels >= 0.42) {
      completedRef.current = true;
      onComplete?.();
    }
  };

  const getLocalPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const eraseAt = (from, to) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  };

  const handlePointerDown = (e) => {
    if (completedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setHasStartedScratch(true);
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    eraseAt(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || completedRef.current) return;
    const pt = getLocalPoint(e);
    const prev = lastPointRef.current || pt;
    eraseAt(prev, pt);
    lastPointRef.current = pt;

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 4 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  return (
    <div ref={containerRef} className="relative w-full flex items-center justify-center">
      {children}

      <AnimatePresence>
        {!isRevealed ? (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 z-20 rounded-[20px] overflow-hidden touch-none select-none cursor-crosshair"
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-full block touch-none"
            />

            {/* Prompt text over foil until user starts scratching */}
            {!hasStartedScratch ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-4 text-center">
                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
                >
                  <Heart className="w-5 h-5 fill-[#DB2777] text-[#DB2777]" />
                </motion.div>
                <span className="font-display font-bold text-[17px] text-[#6B102E] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                  Scratch Here!
                </span>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
