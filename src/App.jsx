import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_DATA } from './data/storyData';
import { storyAudio } from './utils/audioEngine';
import IPhoneFrame from './components/IPhoneFrame';
import { TopBar } from './components/ui/TopBar';
import { HeroScreen } from './screens/HeroScreen';
import { TimelineScreen } from './screens/TimelineScreen';
import { ReasonsScreen } from './screens/ReasonsScreen';
import { LoveLetterScreen } from './screens/LoveLetterScreen';
import { FinaleScreen } from './screens/FinaleScreen';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SCREENS = 5;

const screenSlideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 36 : -36,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -36 : 36,
    opacity: 0,
  }),
};

export default function App() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAudible, setIsAudible] = useState(false);
  const [hasInteractedAudio, setHasInteractedAudio] = useState(false);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);

  const phoneScreenRef = useRef(null);

  // Configure audio track & GSAP ScrollTrigger custom scroller on mount
  useEffect(() => {
    storyAudio.configure(STORY_DATA.audio.customTrackUrl);

    if (phoneScreenRef.current) {
      ScrollTrigger.defaults({ scroller: phoneScreenRef.current });
    }

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      storyAudio.destroy();
    };
  }, []);

  // Scroll back to top of the iPhone screen and refresh ScrollTrigger when entering scrollable views
  useEffect(() => {
    if (phoneScreenRef.current) {
      phoneScreenRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (step === 1 || step === 3) {
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 360);
      return () => window.clearTimeout(timer);
    }
  }, [step]);

  const goToStep = useCallback(
    (nextStep) => {
      if (nextStep < 0 || nextStep >= TOTAL_SCREENS || nextStep === step) return;
      setDirection(nextStep > step ? 1 : -1);
      setStep(nextStep);
    },
    [step]
  );

  const handleHeroReveal = async () => {
    setIsHeroRevealed(true);
    if (!hasInteractedAudio) {
      const audible = await storyAudio.startFromInteraction();
      setIsAudible(audible);
      setHasInteractedAudio(true);
    }
  };

  const handleHeroNext = async () => {
    if (!hasInteractedAudio) {
      const audible = await storyAudio.startFromInteraction();
      setIsAudible(audible);
      setHasInteractedAudio(true);
    }
    goToStep(1);
  };

  const handleToggleAudio = async () => {
    const audible = await storyAudio.toggleMute();
    setIsAudible(audible);
    setHasInteractedAudio(true);
  };

  const handleReplay = () => {
    setDirection(-1);
    setStep(0);
  };

  const renderScreen = () => {
    switch (step) {
      case 0:
        return (
          <HeroScreen
            data={STORY_DATA.hero}
            isRevealed={isHeroRevealed}
            onReveal={handleHeroReveal}
            onNext={handleHeroNext}
          />
        );
      case 1:
        return (
          <TimelineScreen
            data={STORY_DATA.timeline}
            phoneScreenRef={phoneScreenRef}
            onNext={() => goToStep(2)}
          />
        );
      case 2:
        return (
          <ReasonsScreen
            data={STORY_DATA.reasons}
            onNext={() => goToStep(3)}
          />
        );
      case 3:
        return (
          <LoveLetterScreen
            data={STORY_DATA.loveLetter}
            phoneScreenRef={phoneScreenRef}
            onNext={() => goToStep(4)}
          />
        );
      case 4:
        return <FinaleScreen data={STORY_DATA.finale} onReplay={handleReplay} />;
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`desktop-viewport-container theme-page-${step}`}>
        <IPhoneFrame>
          {/* Top Bar placed safely below the Dynamic Island on desktop & notch safe-area on mobile */}
          <div className="shrink-0 bg-[#FFF9FB]/95 backdrop-blur-sm z-20 safe-top-inset md:pt-[44px] md:pb-1.5">
            <TopBar
              currentStep={step}
              totalSteps={TOTAL_SCREENS}
              onBack={() => goToStep(step - 1)}
              onSelectStep={goToStep}
              isAudible={isAudible}
              hasInteractedAudio={hasInteractedAudio}
              onToggleAudio={handleToggleAudio}
            />
          </div>

          {/* Isolated Scrollable Inner Viewport (GSAP ScrollTrigger scroller target) */}
          <main
            ref={phoneScreenRef}
            className="phone-scroll-container relative flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden bg-[#FFF9FB]"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={screenSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={step === 0 || step === 1 ? 'h-full w-full' : 'min-h-full w-full'}
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Subtle iOS Home Indicator on Desktop Frame */}
          <div
            aria-hidden="true"
            className="hidden md:flex justify-center pt-1.5 pb-[9px] shrink-0 bg-[#FFF9FB] pointer-events-none"
          >
            <div className="w-[116px] h-[4.5px] rounded-full bg-[#6B102E]/20" />
          </div>
        </IPhoneFrame>
      </div>
    </MotionConfig>
  );
}
