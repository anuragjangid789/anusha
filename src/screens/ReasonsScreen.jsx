import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Pointer } from 'lucide-react';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { TenorSticker } from '../components/ui/TenorSticker';

function FlipReasonCard({ item, isFlipped, onToggle, showHandHint = false }) {
  return (
    <div className="perspective-1000 h-[138px] w-full">
      <motion.button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `${item.title}: ${item.note}`
            : `Reason ${item.number}. Tap to reveal`
        }
        whileTap={{ scale: 0.97 }}
        className="relative w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] rounded-[24px]"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="relative w-full h-full preserve-3d"
        >
          {/* Card Front */}
          <div className="backface-hidden absolute inset-0 rounded-[24px] bg-[#FFDCE6] px-2.5 py-2 flex items-center gap-3.5 border-2 border-[#FFDCE6]">
            {item.tenorPostId || item.gifUrl ? (
              <TenorSticker
                postId={item.tenorPostId}
                gifUrl={item.gifUrl}
                alt={item.title}
              />
            ) : null}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[12.5px] font-bold tracking-wider uppercase text-[#DB2777]">
                Reason #{item.number}
              </span>
              <span className="text-[18px] font-display font-bold text-[#6B102E] leading-tight">
                {item.title}
              </span>
            </div>

            {/* 2-second hand tap indication on first card */}
            <AnimatePresence>
              {showHandHint && !isFlipped ? (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute right-5 bottom-4 flex items-center justify-center z-20"
                >
                  <motion.span
                    animate={{ scale: [0.8, 1.55], opacity: [0.65, 0] }}
                    transition={{ duration: 0.85, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute w-9 h-9 rounded-full border-2 border-[#DB2777]"
                  />
                  <motion.div
                    animate={{ y: [0, 4, 0], scale: [1, 0.88, 1] }}
                    transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-9 h-9 rounded-full bg-white/95 border border-[#FFDCE6] shadow-md flex items-center justify-center text-[#DB2777]"
                  >
                    <Pointer className="w-5 h-5 fill-[#FFDCE6] stroke-[#DB2777] stroke-[2.2]" />
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Card Back */}
          <div
            style={{ transform: 'rotateY(180deg)' }}
            className="backface-hidden absolute inset-0 rounded-[24px] bg-white px-3.5 py-2.5 flex flex-col justify-center gap-1 border-2 border-[#DB2777]/35 shadow-[0_8px_18px_-10px_rgba(219,39,119,0.28)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-[18px] text-[#DB2777] leading-tight">
                {item.title}
              </span>
              <Heart className="w-4 h-4 fill-[#DB2777] text-[#DB2777] shrink-0" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] leading-[1.45] text-[#6B102E] font-medium">
              {item.note}
            </p>
          </div>
        </motion.div>
      </motion.button>
    </div>
  );
}

export function ReasonsScreen({ data, onNext }) {
  const [flippedIds, setFlippedIds] = useState([]);
  const [showHandHint, setShowHandHint] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowHandHint(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleCard = (id) => {
    if (showHandHint) setShowHandHint(false);
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    if (flippedIds.length === data.items.length) {
      setFlippedIds([]);
    } else {
      setFlippedIds(data.items.map((item) => item.id));
    }
  };

  const unlockedCount = flippedIds.length;
  const totalCount = data.items.length;
  const allUnlocked = unlockedCount === totalCount;

  return (
    <section
      aria-label="Reasons I Love You"
      className="min-h-full w-full px-5 pt-2 pb-6 safe-bottom-inset md:pb-5 flex flex-col items-center justify-between gap-4"
    >
      {/* Header + Unlocked Progress Counter */}
      <div className="w-full flex flex-col items-center text-center mt-1">
        <h2 className="font-display font-bold text-[32px] text-[#6B102E] tracking-tight leading-tight">
          {data.heading}
        </h2>

        <div className="mt-2.5 flex items-center gap-2">
          <motion.span
            animate={allUnlocked ? { scale: [1, 1.07, 1] } : undefined}
            transition={{ duration: 0.4 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
              allUnlocked
                ? 'bg-[#DB2777] text-white'
                : 'bg-[#FFDCE6] text-[#6B102E]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>
              {unlockedCount} / {totalCount} revealed
            </span>
          </motion.span>

          <button
            type="button"
            onClick={revealAll}
            className="text-[12px] font-semibold text-[#9D5C70] hover:text-[#DB2777] underline underline-offset-2 cursor-pointer px-1.5 py-1"
          >
            {allUnlocked ? 'Hide all' : 'Reveal all'}
          </button>
        </div>
      </div>

      {/* Vertical One-by-One Flip Cards */}
      <div className="w-full flex flex-col gap-3">
        {data.items.map((item, index) => (
          <FlipReasonCard
            key={item.id}
            item={item}
            isFlipped={flippedIds.includes(item.id)}
            showHandHint={index === 0 && showHandHint}
            onToggle={() => toggleCard(item.id)}
          />
        ))}
      </div>

      {/* Next CTA */}
      <div className="w-full pt-1">
        <PrimaryButton label="Next" onClick={onNext} />
      </div>
    </section>
  );
}
