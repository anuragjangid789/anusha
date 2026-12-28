import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { PrimaryButton } from '../components/ui/PrimaryButton';

/**
 * Custom rose-pink fountain pen whose nib tracks the active writing tip
 * and bobs naturally like a real hand writing across lined stationery.
 */
function WritingPen() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block w-0 h-0 align-baseline select-none pointer-events-none"
    >
      {/* Fresh ink dot right at the nib tip */}
      <motion.span
        animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 0.35, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[1px] -bottom-[2px] w-[5px] h-[5px] rounded-full bg-[#DB2777]"
      />

      {/* Angled Fountain Pen SVG anchored by its nib at (0, 0) */}
      <motion.svg
        viewBox="0 0 64 64"
        className="absolute left-[1px] bottom-[1px] w-11 h-11 overflow-visible drop-shadow-[0_4px_6px_rgba(107,16,46,0.22)]"
        style={{ transformOrigin: '2px 62px' }}
        animate={{
          x: [0, 1.4, -0.8, 1.2, 0],
          y: [0, -2.5, 0.4, -1.8, 0],
          rotate: [-4, 5, -3, 4, -4],
        }}
        transition={{
          duration: 0.42,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Pen Body (Rose Pink Barrel) */}
        <path
          d="M16 46 L48 14 C51 11, 56 12, 58 14 C60 16, 61 21, 58 24 L26 56 Z"
          fill="#F472B6"
          stroke="#6B102E"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Barrel Highlight */}
        <path
          d="M21 43 L49 15"
          stroke="#FFF9FB"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Gold Collar Ring */}
        <path
          d="M14 44 L28 58 L24 61 L11 48 Z"
          fill="#FBBF24"
          stroke="#6B102E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Metal Nib */}
        <path
          d="M12 49 L23 59 L2 62 Z"
          fill="#FFFDFD"
          stroke="#6B102E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Nib Slit & Breather Hole */}
        <line x1="2" y1="62" x2="14" y2="55" stroke="#DB2777" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="14.5" cy="54.5" r="1.5" fill="#DB2777" />
        {/* Pocket Clip */}
        <path
          d="M44 18 L55 7 C57 5, 60 7, 58 9 L48 19"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </motion.svg>
    </span>
  );
}

export function LoveLetterScreen({ data, phoneScreenRef, onNext }) {
  const segments = useMemo(
    () => [data.greeting, ...data.lines, data.signature, data.signerName],
    [data.greeting, data.lines, data.signature, data.signerName]
  );

  const segmentOffsets = useMemo(() => {
    const offsets = [];
    let running = 0;
    for (const seg of segments) {
      offsets.push({ start: running, end: running + seg.length, text: seg });
      running += seg.length;
    }
    return { offsets, totalChars: running };
  }, [segments]);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [typedChars, setTypedChars] = useState(() =>
    prefersReducedMotion ? segmentOffsets.totalChars : 0
  );
  const penAnchorRef = useRef(null);

  const isComplete = typedChars >= segmentOffsets.totalChars;

  // Natural human-paced character-by-character writing loop
  useEffect(() => {
    if (isComplete) return;

    // Determine current character for natural punctuation pauses
    let currentChar = '';
    for (const seg of segmentOffsets.offsets) {
      if (typedChars >= seg.start && typedChars < seg.end) {
        currentChar = seg.text[typedChars - seg.start];
        break;
      }
    }

    let delay = 28;
    if (currentChar === ',' || currentChar === ';') delay = 130;
    else if (currentChar === '.' || currentChar === '!' || currentChar === '?') delay = 240;
    else if (currentChar === '—') delay = 150;

    const timer = window.setTimeout(() => {
      setTypedChars((prev) => Math.min(prev + 1, segmentOffsets.totalChars));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedChars, isComplete, segmentOffsets]);

  // Keep the active writing pen smoothly in view inside the phone screen
  useEffect(() => {
    if (isComplete || !penAnchorRef.current || !phoneScreenRef?.current) return;
    const scroller = phoneScreenRef.current;
    const anchorRect = penAnchorRef.current.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();

    if (anchorRect.bottom > scrollerRect.bottom - 36) {
      scroller.scrollBy({ top: 48, behavior: 'smooth' });
    }
  }, [typedChars, isComplete, phoneScreenRef]);

  const renderSegment = (segIndex) => {
    const seg = segmentOffsets.offsets[segIndex];
    if (!seg) return null;

    const visibleCount = Math.max(0, Math.min(seg.text.length, typedChars - seg.start));
    const visibleText = seg.text.slice(0, visibleCount);
    const isPenHere =
      !isComplete && typedChars >= seg.start && typedChars < seg.end;

    // Also keep pen at the end of the previous segment momentarily if just transitioning
    const isVisible = typedChars > seg.start || (segIndex === 0 && typedChars === 0);

    if (!isVisible) return null;

    return (
      <>
        <span>{visibleText}</span>
        {isPenHere ? (
          <span ref={penAnchorRef}>
            <WritingPen />
          </span>
        ) : null}
      </>
    );
  };

  const showSignatureBlock = typedChars >= segmentOffsets.offsets[segments.length - 2].start;

  return (
    <section
      aria-label="Love Letter"
      className="min-h-full w-full px-5 pt-2 pb-6 safe-bottom-inset md:pb-5 flex flex-col items-center justify-between gap-4"
    >
      {/* Header */}
      <div className="text-center mt-1">
        <h2 className="font-display font-bold text-[26px] text-[#6B102E] tracking-tight leading-tight">
          {data.heading}
        </h2>
      </div>

      {/* Fixed Real Textured Stationery Paper Card */}
      <div className="w-full relative">
        {/* Heart Wax Seal Accent */}
        <div
          aria-hidden="true"
          className="absolute -top-3.5 right-4 w-9 h-9 rounded-full bg-[#DB2777] border-2 border-[#FFF9FB] flex items-center justify-center shadow-sm z-20"
        >
          <Heart className="w-4 h-4 fill-white text-white" />
        </div>

        <div
          onClick={() => {
            if (!isComplete) setTypedChars(segmentOffsets.totalChars);
          }}
          className="w-full min-h-[460px] rounded-[22px] border border-[#E9D4BE] stationery-paper px-5 pt-6 pb-7 relative cursor-pointer flex flex-col justify-between"
        >
          <div>
            {/* Handwritten Greeting */}
            <p className="font-hand font-bold text-[34px] text-[#B91C5C] leading-tight mb-3 min-h-[40px]">
              {renderSegment(0)}
            </p>

            {/* Handwritten-Style Animated Letter Paragraphs */}
            <div className="space-y-3.5">
              {data.lines.map((_, index) => {
                const segIndex = index + 1;
                const seg = segmentOffsets.offsets[segIndex];
                if (typedChars <= seg.start) return null;

                return (
                  <p
                    key={index}
                    className="font-hand font-semibold text-[23px] leading-[1.38] text-[#4A1C2A]"
                  >
                    {renderSegment(segIndex)}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Signature Block */}
          {showSignatureBlock ? (
            <div className="mt-5 pt-3.5 border-t border-[#E6CEB5] flex items-end justify-between gap-2">
              <div>
                <p className="font-hand font-semibold text-[20px] text-[#8B5E4B] min-h-[24px]">
                  {renderSegment(segments.length - 2)}
                </p>
                <p className="font-hand font-bold text-[32px] text-[#B91C5C] leading-none mt-0.5 min-h-[34px]">
                  {renderSegment(segments.length - 1)}
                </p>
              </div>
              {isComplete ? (
                <span className="font-hand font-semibold text-[20px] text-[#8B5E4B]">
                  {data.dateLabel}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="w-full pt-1">
        <PrimaryButton label="Next" onClick={onNext} />
      </div>
    </section>
  );
}
