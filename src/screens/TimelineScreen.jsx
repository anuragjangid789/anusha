import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { PrimaryButton } from '../components/ui/PrimaryButton';

const SWIPE_OFFSET_THRESHOLD = 75;
const SWIPE_VELOCITY_THRESHOLD = 350;

export function TimelineScreen({ data, onNext }) {
  const cards = data.milestones;
  const total = cards.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [nudgeFirstCard, setNudgeFirstCard] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || hasInteracted || activeIndex !== 0) return;

    const startTimer = window.setTimeout(() => {
      setNudgeFirstCard(true);
    }, 550);

    const stopTimer = window.setTimeout(() => {
      setNudgeFirstCard(false);
    }, 1850);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [hasInteracted, activeIndex]);

  const handleNextCard = () => {
    setHasInteracted(true);
    setNudgeFirstCard(false);
    setExitDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleDragEnd = (_event, info) => {
    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      setHasInteracted(true);
      setNudgeFirstCard(false);
      setExitDirection(-1);
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      setHasInteracted(true);
      setNudgeFirstCard(false);
      setExitDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }
  };

  // Build visible stack order (up to 4 cards visible in the deck, top card last in DOM)
  const visibleStack = [];
  const maxVisible = Math.min(4, total);
  for (let depth = maxVisible - 1; depth >= 0; depth -= 1) {
    const idx = (activeIndex + depth) % total;
    visibleStack.push({ item: cards[idx], idx, depth });
  }

  return (
    <section
      aria-label="Our Little Story Polaroid Stack"
      className="relative h-full w-full px-5 pt-0.5 pb-3 safe-bottom-inset md:pt-0.5 md:pb-2.5 flex flex-col items-center justify-evenly overflow-hidden"
    >
      {/* Header */}
      <div className="text-center relative z-10">
        <h2 className="font-display font-bold text-[25px] text-[#6B102E] tracking-tight leading-tight">
          {data.heading}
        </h2>
        <p className="text-[12px] font-medium text-[#9D5C70] mt-0.5">
          Swipe or tap the top Polaroid ({activeIndex + 1} / {total})
        </p>
      </div>

      {/* Interactive Stacked Polaroid Deck */}
      <div className="relative w-full max-w-[274px] h-[432px] flex items-center justify-center select-none">
        {/* Subtle decorative background hearts */}
        <Heart
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 top-6 w-5 h-5 fill-[#F472B6]/40 text-[#F472B6]/40 -rotate-12"
        />
        <Heart
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 bottom-8 w-5 h-5 fill-[#DB2777]/35 text-[#DB2777]/35 rotate-12"
        />

        <AnimatePresence initial={false} custom={exitDirection} mode="popLayout">
          {visibleStack.map(({ item, depth }) => {
            const isTop = depth === 0;
            const stackRotate =
              depth === 0 ? 0 : depth % 2 === 1 ? -3.2 * depth * 0.65 : 3.2 * depth * 0.65;
            const stackScale = 1 - depth * 0.045;
            const stackY = depth * 9;

            return (
              <motion.article
                key={item.id}
                custom={exitDirection}
                style={{
                  zIndex: total - depth,
                  originX: 0.5,
                  originY: 0.7,
                }}
                initial={
                  isTop
                    ? { scale: 0.94, y: 12, opacity: 0.85, rotate: 0, x: 0 }
                    : false
                }
                animate={
                  isTop && nudgeFirstCard
                    ? {
                        scale: stackScale,
                        y: stackY,
                        x: [0, 34, -14, 0],
                        rotate: [0, 3.5, -1.8, 0],
                        opacity: 1,
                      }
                    : {
                        scale: stackScale,
                        y: stackY,
                        x: 0,
                        rotate: stackRotate,
                        opacity: 1 - depth * 0.12,
                      }
                }
                exit={{
                  x: exitDirection * 280,
                  rotate: exitDirection * 18,
                  opacity: 0,
                  scale: 0.92,
                  transition: { duration: 0.24, ease: 'easeIn' },
                }}
                transition={
                  isTop && nudgeFirstCard
                    ? { duration: 1.15, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 300, damping: 24 }
                }
                drag={isTop ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.55}
                onDragEnd={isTop ? handleDragEnd : undefined}
                whileDrag={{ rotate: 4, scale: 1.02, cursor: 'grabbing' }}
                onClick={isTop ? handleNextCard : undefined}
                className={`absolute w-full flex flex-col justify-between bg-white rounded-[22px] p-2.5 pb-3.5 border border-[#FFDCE6] shadow-[0_14px_28px_-12px_rgba(107,16,46,0.24)] ${
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                {/* Pastel Washi Tape Strip */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 w-16 h-4 rounded-sm bg-[#FFDCE6]/90 border border-white/80"
                />

                {/* Cute Corner Sticker */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3 -right-2 w-8 h-8 rounded-full bg-[#FFDCE6] border-2 border-white flex items-center justify-center text-[15px] shadow-xs"
                >
                  {item.sticker}
                </span>

                {/* Portrait Photo Window matching 3:4 / 4:5 image proportions */}
                <div className="w-full aspect-[3/4] rounded-[14px] overflow-hidden bg-[#FFDCE6]/45 pointer-events-none">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Polaroid Chin */}
                <div className="mt-2 px-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-[17.5px] text-[#6B102E] leading-snug">
                      {item.title}
                    </h3>
                    <span className="font-hand font-semibold text-[16.5px] text-[#DB2777] shrink-0">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#9D5C70] leading-snug mt-0.5 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Deck Indicator Dots + Primary Next CTA */}
      <div className="w-full flex flex-col items-center gap-2 mt-1 relative z-10">
        <div className="flex items-center gap-1.5">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setExitDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              aria-label={`Show ${c.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-5 bg-[#DB2777]'
                  : 'w-2 bg-[#FFDCE6] hover:bg-[#F472B6]/60'
              }`}
            />
          ))}
        </div>

        <div className="w-full">
          <PrimaryButton label="Next" onClick={onNext} />
        </div>
      </div>
    </section>
  );
}
