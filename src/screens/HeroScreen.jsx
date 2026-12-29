import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Music } from 'lucide-react';
import { HuggingBears } from '../components/illustrations/HuggingBears';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { ScratchCard } from '../components/ui/ScratchCard';

const RISING_HEARTS = [
  { id: 'h1', left: '6%', size: 15, color: '#F472B6', opacity: 0.45, duration: 15.5, delay: -2.8, sway: 10 },
  { id: 'h2', left: '14%', size: 11, color: '#DB2777', opacity: 0.28, duration: 18.5, delay: -9.5, sway: -8 },
  { id: 'h3', left: '22%', size: 18, color: '#FB7185', opacity: 0.36, duration: 16.8, delay: -6.2, sway: 12 },
  { id: 'h4', left: '31%', size: 12, color: '#F9A8D4', opacity: 0.5, duration: 14.4, delay: -11.2, sway: -10 },
  { id: 'h5', left: '41%', size: 14, color: '#DB2777', opacity: 0.26, duration: 19.6, delay: -2.1, sway: 9 },
  { id: 'h6', left: '50%', size: 16, color: '#F472B6', opacity: 0.38, duration: 16.2, delay: -8.4, sway: -11 },
  { id: 'h7', left: '59%', size: 11, color: '#FB7185', opacity: 0.34, duration: 14.9, delay: -13.0, sway: 8 },
  { id: 'h8', left: '68%', size: 19, color: '#F472B6', opacity: 0.4, duration: 19.0, delay: -4.8, sway: -12 },
  { id: 'h9', left: '77%', size: 13, color: '#DB2777', opacity: 0.28, duration: 16.0, delay: -10.8, sway: 10 },
  { id: 'h10', left: '85%', size: 16, color: '#FB7185', opacity: 0.38, duration: 15.2, delay: -3.6, sway: -9 },
  { id: 'h11', left: '92%', size: 12, color: '#F472B6', opacity: 0.42, duration: 17.8, delay: -7.5, sway: 8 },
  { id: 'h12', left: '10%', size: 14, color: '#F9A8D4', opacity: 0.44, duration: 20.5, delay: -14.8, sway: -10 },
  { id: 'h13', left: '46%', size: 10, color: '#DB2777', opacity: 0.24, duration: 17.2, delay: -12.0, sway: 7 },
  { id: 'h14', left: '73%', size: 15, color: '#F9A8D4', opacity: 0.46, duration: 19.4, delay: -1.1, sway: -9 },
];

function fireRevealBurst() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  confetti({
    particleCount: 28,
    spread: 60,
    origin: { y: 0.52 },
    colors: ['#DB2777', '#F472B6', '#FB7185', '#FFFFFF', '#FFDCE6'],
    disableForReducedMotion: true,
  });
}

export function HeroScreen({ data, isRevealed, onReveal, onNext }) {
  const [tapBursts, setTapBursts] = useState([]);
  const [whisperIndex, setWhisperIndex] = useState(-1);

  const whispers = data.whispers || ['I love you! 💖'];

  const handleScratchComplete = () => {
    fireRevealBurst();
    onReveal?.();
  };

  const handleCardTap = () => {
    if (!isRevealed) return;
    const id = Date.now() + Math.random();
    const offsetX = (Math.random() - 0.5) * 90;
    setTapBursts((prev) => [...prev.slice(-7), { id, offsetX }]);
    setWhisperIndex((prev) => (prev + 1) % whispers.length);

    window.setTimeout(() => {
      setTapBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  return (
    <section
      aria-label="Welcome"
      className="relative h-full w-full px-6 pt-3 pb-4 safe-bottom-inset md:pt-2 md:pb-3 flex flex-col items-center justify-evenly overflow-hidden"
    >
      {/* Rising Floating Hearts from Bottom to Top (GPU-composited) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        {RISING_HEARTS.map((h) => (
          <motion.div
            key={h.id}
            style={{ left: h.left, top: '104%' }}
            animate={{
              y: [0, -900],
              x: [0, h.sway, -h.sway * 0.7, h.sway * 0.5, 0],
              rotate: [-12, 10, -8, 12, -12],
              opacity: [0, h.opacity, h.opacity, 0],
              scale: [0.85, 1.05, 1, 0.9],
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.12, 0.85, 1],
            }}
            className="absolute"
          >
            <Heart
              style={{ width: h.size, height: h.size, color: h.color, fill: h.color }}
            />
          </motion.div>
        ))}
      </div>

      {/* Stacked Display Title */}
      <div className="relative z-10 flex flex-col items-center text-center select-none">
        <h1 className="font-display font-bold uppercase tracking-tight leading-[0.92]">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="block text-[32px] text-[#6B102E]"
          >
            {data.line1}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, type: 'spring', stiffness: 280, damping: 20 }}
            className="block text-[37px] text-[#DB2777] my-0.5 tracking-[-0.02em]"
          >
            {data.line2}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="inline-flex items-center justify-center gap-2 font-hand font-bold normal-case tracking-normal text-[44px] leading-none text-[#6B102E] mt-0.5"
          >
            <Heart className="w-4 h-4 fill-[#F472B6] text-[#F472B6]" aria-hidden="true" />
            <span>{data.line3}</span>
            <Heart className="w-4 h-4 fill-[#F472B6] text-[#F472B6]" aria-hidden="true" />
          </motion.span>
        </h1>
      </div>

      {/* Scratchable Pastel Illustration Card with Floating Corner Hearts */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <motion.div
          onClick={handleCardTap}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={isRevealed ? { scale: 0.97 } : undefined}
          transition={{ duration: 0.45, delay: 0.15, type: 'spring', stiffness: 280, damping: 22 }}
          className={`relative w-full max-w-[286px] bg-[#FFDCE6] rounded-[26px] px-4 py-4 flex flex-col items-center justify-center ring-2 ring-white/80 ${
            isRevealed ? 'cursor-pointer' : ''
          }`}
        >
          {/* Soft cream inner spotlight behind the bears */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 rounded-full bg-radial from-[#FFF9FB]/85 via-[#FFF9FB]/30 to-transparent"
          />

          {/* Top-left floating heart sticker */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -6, 0], rotate: [-12, -4, -12], scale: [1, 1.08, 1] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3.5 -left-2.5 w-10 h-10 rounded-full bg-[#FFF9FB] flex items-center justify-center border-2 border-[#FFDCE6] z-30 pointer-events-none"
          >
            <Heart className="w-5 h-5 fill-[#DB2777] text-[#DB2777]" />
          </motion.div>

          {/* Top-right floating heart sticker */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -7, 0], rotate: [10, 18, 10], scale: [1, 1.1, 1] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -top-3 -right-2.5 w-9 h-9 rounded-full bg-[#FFF9FB] flex items-center justify-center border-2 border-[#FFDCE6] z-30 pointer-events-none"
          >
            <Heart className="w-4 h-4 fill-[#F472B6] text-[#F472B6]" />
          </motion.div>

          {/* Bottom-left mini heart sticker */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -4, 0], rotate: [-6, 6, -6] }}
            transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="absolute -bottom-2.5 left-4 w-8 h-8 rounded-full bg-[#FFF9FB] flex items-center justify-center border-2 border-[#FFDCE6] z-30 pointer-events-none"
          >
            <Heart className="w-3.5 h-3.5 fill-[#FB7185] text-[#FB7185]" />
          </motion.div>

          {/* Bottom-right mini heart sticker */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85], rotate: [0, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute -bottom-2.5 right-4 w-8 h-8 rounded-full bg-[#FFF9FB] flex items-center justify-center border-2 border-[#FFDCE6] z-30 pointer-events-none"
          >
            <Heart className="w-4 h-4 fill-[#DB2777] text-[#DB2777]" />
          </motion.div>

          {/* Tap-triggered floating hearts */}
          <AnimatePresence>
            {tapBursts.map((burst) => (
              <motion.span
                key={burst.id}
                aria-hidden="true"
                initial={{ opacity: 1, y: 10, x: burst.offsetX, scale: 0.6 }}
                animate={{ opacity: 0, y: -88, scale: 1.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30"
              >
                <Heart className="w-6 h-6 fill-[#DB2777] text-[#DB2777]" />
              </motion.span>
            ))}
          </AnimatePresence>

          <ScratchCard isRevealed={isRevealed} onComplete={handleScratchComplete}>
            <div className="relative z-10 py-1">
              <HuggingBears customImageUrl={data.customImageUrl} />
            </div>
          </ScratchCard>
        </motion.div>

        {/* Cute Whisper Pill when tapping the revealed bears */}
        <div className="h-5 mt-1.5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isRevealed && whisperIndex >= 0 ? (
              <motion.span
                key={whisperIndex}
                initial={{ opacity: 0, y: 5, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.22 }}
                className="inline-flex items-center rounded-full bg-white border border-[#FFDCE6] px-3 py-0.5 text-[12px] font-semibold text-[#DB2777]"
              >
                {whispers[whisperIndex]}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Area: Scratch Prompt before reveal -> Subtitle, Next Button & Song after reveal */}
      <div className="relative z-10 w-full min-h-[118px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {isRevealed ? (
            <motion.div
              key="revealed-controls"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, type: 'spring', stiffness: 260, damping: 22 }}
              className="w-full flex flex-col items-center gap-2.5"
            >
              <p className="text-[13px] font-medium text-[#9D5C70] text-center max-w-[270px] leading-snug">
                {data.subtitle}
              </p>

              <div className="w-full">
                <PrimaryButton label="Next" onClick={onNext} />
              </div>

              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9D5C70]/85">
                <Music className="w-3 h-3 text-[#DB2777]" aria-hidden="true" />
                <span>Playing our song ♪</span>
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="scratch-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-[13px] font-semibold text-[#9D5C70] text-center max-w-[240px]"
            >
              Scratch the pink card above to unlock your surprise 💖
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
