import { motion } from 'motion/react';
import { ArrowLeft, Heart, Volume2, VolumeX } from 'lucide-react';

export function TopBar({
  currentStep,
  totalSteps,
  onBack,
  onSelectStep,
  isAudible,
  hasInteractedAudio,
  onToggleAudio,
}) {
  return (
    <header className="w-full px-5 pb-1 flex items-center justify-between gap-2">
      {/* Back Button */}
      <div className="w-9 flex justify-start">
        {currentStep > 0 ? (
          <motion.button
            type="button"
            onClick={onBack}
            whileTap={{ scale: 0.9 }}
            aria-label="Go to previous screen"
            className="w-9 h-9 rounded-full bg-[#FFDCE6]/75 hover:bg-[#FFDCE6] text-[#6B102E] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          </motion.button>
        ) : null}
      </div>

      {/* Heart/Dot Progress Bar */}
      <nav aria-label="Story progress" className="flex items-center gap-2">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`Jump to screen ${idx + 1} of ${totalSteps}`}
              aria-current={isActive ? 'step' : undefined}
              className="p-0.5 cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#DB2777] rounded-full"
            >
              {isActive ? (
                <motion.span
                  layoutId="active-step-heart"
                  className="flex items-center justify-center text-[#DB2777]"
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                >
                  <Heart className="w-4 h-4 fill-[#DB2777] text-[#DB2777]" />
                </motion.span>
              ) : (
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isPast
                      ? 'w-2 h-2 bg-[#DB2777]/65'
                      : 'w-2 h-2 bg-[#FFDCE6] ring-1 ring-[#9D5C70]/25'
                  }`}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Mute / Unmute Audio Control */}
      <div className="w-9 flex justify-end">
        <motion.button
          type="button"
          onClick={onToggleAudio}
          whileTap={{ scale: 0.9 }}
          aria-label={isAudible ? 'Mute background music' : 'Play background music'}
          title={
            hasInteractedAudio
              ? isAudible
                ? 'Mute music'
                : 'Unmute music'
              : 'Play music'
          }
          className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
            isAudible
              ? 'bg-[#DB2777] text-white shadow-sm'
              : 'bg-[#FFDCE6]/75 hover:bg-[#FFDCE6] text-[#6B102E]'
          }`}
        >
          {isAudible ? (
            <Volume2 className="w-4 h-4 stroke-[2.2]" />
          ) : (
            <VolumeX className="w-4 h-4 stroke-[2.2]" />
          )}
        </motion.button>
      </div>
    </header>
  );
}
