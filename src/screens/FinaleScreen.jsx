import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { CelebrationBear } from '../components/illustrations/CelebrationBear';
import { PrimaryButton } from '../components/ui/PrimaryButton';

function fireHeartConfetti() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  try {
    const heartShape = confetti.shapeFromPath({
      path: 'M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z',
    });

    confetti({
      particleCount: 42,
      spread: 68,
      origin: { y: 0.56 },
      colors: ['#DB2777', '#F472B6', '#FB7185', '#FFFFFF', '#FFDCE6'],
      shapes: [heartShape, 'circle'],
      scalar: 1.05,
      disableForReducedMotion: true,
    });
  } catch {
    confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.56 },
      colors: ['#DB2777', '#F472B6', '#FB7185', '#FFFFFF', '#FFDCE6'],
      disableForReducedMotion: true,
    });
  }
}

export function FinaleScreen({ data, onReplay }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      fireHeartConfetti();
    }, 220);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      aria-label="Anniversary Finale"
      className="min-h-full w-full px-6 pt-2 pb-6 safe-bottom-inset md:pb-5 flex flex-col items-center justify-between gap-4"
    >
      {/* Celebratory Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mt-1"
      >
        <h2 className="font-display font-bold text-[32px] text-[#DB2777] tracking-tight leading-tight">
          {data.heading}
        </h2>
      </motion.div>

      {/* Celebratory Bear Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        className="relative w-full max-w-[292px] bg-[#FFDCE6] rounded-[28px] px-5 py-6 flex flex-col items-center justify-center"
      >
        <CelebrationBear
          customImageUrl={data.customImageUrl}
          tenorPostId={data.tenorPostId}
        />
      </motion.div>

      {/* Closing Message */}
      <p className="text-[14px] font-medium text-[#6B102E] text-center max-w-[285px] leading-relaxed">
        {data.message}
      </p>

      {/* Replay Action */}
      <div className="w-full">
        <PrimaryButton
          label="Replay Our Story"
          onClick={onReplay}
          showPlayIcon={false}
          icon={<RotateCcw className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />}
        />
      </div>
    </section>
  );
}
