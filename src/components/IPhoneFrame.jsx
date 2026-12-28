import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

/**
 * iPhone 15 Pro / 16 Pro Chassis Frame for Desktop Screens
 * Features Subtle 3D Gyroscope/Mouse Parallax for Desktop Showcase
 * Enhanced Titanium Hardware Buttons with precision chamfer & tactile specular highlights
 */
export default function IPhoneFrame({ children }) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth buttery spring physics
  const springX = useSpring(mouseX, { stiffness: 90, damping: 18, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 18, mass: 0.3 });

  // Subtle 3D tilt angles (±6.5 deg)
  const rotateY = useTransform(springX, [-1, 1], [-6.5, 6.5]);
  const rotateX = useTransform(springY, [-1, 1], [6.5, -6.5]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMediaChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (!desktop) {
        mouseX.set(0);
        mouseY.set(0);
      }
    };

    const handleMouseMove = (e) => {
      if (window.innerWidth < 768 || mediaQuery.matches) return;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const normX = (e.clientX - centerX) / (centerX || 1);
      const normY = (e.clientY - centerY) / (centerY || 1);

      mouseX.set(normX);
      mouseY.set(normY);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  const enableTilt = isDesktop && !prefersReducedMotion;

  return (
    <motion.div
      className="iphone-wrapper"
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }
          : undefined
      }
    >
      {/* Physical Hardware Buttons on Left Titanium Edge */}
      <div className="btn-hardware btn-action" title="Action Button" aria-hidden="true" />
      <div className="btn-hardware btn-vol-up" title="Volume Up" aria-hidden="true" />
      <div className="btn-hardware btn-vol-down" title="Volume Down" aria-hidden="true" />

      {/* Physical Hardware Buttons on Right Titanium Edge */}
      <div className="btn-hardware btn-power" title="Side Power Button" aria-hidden="true" />
      <div className="btn-hardware btn-camera-control" title="Camera Control Sensor" aria-hidden="true" />

      {/* Main Device Chassis */}
      <div className="iphone-device-frame">
        {/* Dynamic Island (Desktop only) */}
        <div className="iphone-notch" aria-hidden="true">
          <div className="notch-lens" />
          <div className="notch-sensor" />
        </div>

        {/* Inner Web Application Viewport */}
        <div className="inner-app-container">{children}</div>
      </div>
    </motion.div>
  );
}
