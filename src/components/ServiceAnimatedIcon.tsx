import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { ServiceItem } from '../data/agencyData';

interface ServiceAnimatedIconProps {
  iconName: ServiceItem['iconName'];
  isActive: boolean;
  prefersReducedMotion: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServiceAnimatedIcon({
  iconName,
  isActive,
  prefersReducedMotion,
}: ServiceAnimatedIconProps) {
  const [refreshSpins, setRefreshSpins] = useState(0);

  useEffect(() => {
    if (iconName === 'RefreshCw' && isActive && !prefersReducedMotion) {
      setRefreshSpins((prev) => prev + 1);
    }
  }, [iconName, isActive, prefersReducedMotion]);

  const baseIconClass =
    'h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA] transition-colors duration-200 group-hover:text-[#5B21B6] dark:group-hover:text-white';

  switch (iconName) {
    case 'Palette':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
        >
          {/* Smooth Bezier curve drawing */}
          <motion.path
            d="M4 18C6.5 11.5 11.5 8.5 18.5 6.5"
            initial={false}
            animate={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : isActive
                  ? { pathLength: [0.2, 1], opacity: 1 }
                  : { pathLength: 1, opacity: 0.92 }
            }
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          />
          {/* Vector anchor nodes */}
          <motion.circle
            cx="4"
            cy="18"
            r="1.6"
            initial={false}
            animate={prefersReducedMotion ? {} : { scale: isActive ? 1.2 : 1 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          />
          <motion.circle
            cx="18.5"
            cy="6.5"
            r="1.6"
            initial={false}
            animate={prefersReducedMotion ? {} : { scale: isActive ? 1.2 : 1 }}
            transition={{ duration: 0.25, delay: 0.08, ease: EASE_OUT_EXPO }}
          />
          {/* Subtle 4-point design gleam */}
          <motion.path
            d="M17.5 14.5L18.3 16.5L20.3 17.3L18.3 18.1L17.5 20.1L16.7 18.1L14.7 17.3L16.7 16.5Z"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            initial={false}
            animate={
              prefersReducedMotion
                ? { opacity: 0.9, scale: 1, rotate: 0 }
                : isActive
                  ? { opacity: [0.55, 1, 0.9], scale: [0.85, 1.15, 1], rotate: 45 }
                  : { opacity: [0.65, 1, 0.65], scale: [0.95, 1.06, 0.95], rotate: 0 }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.55, ease: EASE_OUT_EXPO }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ originX: '17.5px', originY: '17.3px' }}
          />
          {/* Secondary micro glint */}
          <motion.circle
            cx="7.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            animate={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : { opacity: isActive ? [0.4, 1, 0.8] : [0.35, 0.75, 0.35] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'Code2':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
        >
          {/* Left bracket < */}
          <motion.path
            d="M8.5 7.5L4 12L8.5 16.5"
            initial={false}
            animate={
              prefersReducedMotion
                ? { x: 0 }
                : isActive
                  ? { x: -1.75 }
                  : { x: [0, -0.7, 0] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.25, ease: EASE_OUT_EXPO }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
          />
          {/* Right bracket > */}
          <motion.path
            d="M15.5 7.5L20 12L15.5 16.5"
            initial={false}
            animate={
              prefersReducedMotion
                ? { x: 0 }
                : isActive
                  ? { x: 1.75 }
                  : { x: [0, 0.7, 0] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.25, ease: EASE_OUT_EXPO }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
          />
          {/* Center slash / */}
          <motion.path
            d="M13.5 5.5L10.5 18.5"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            initial={false}
            animate={
              prefersReducedMotion
                ? { rotate: 0, scale: 1 }
                : isActive
                  ? { rotate: -8, scale: 1.08 }
                  : { rotate: 0, scale: 1 }
            }
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            style={{ originX: '12px', originY: '12px' }}
          />
        </svg>
      );

    case 'ShoppingBag':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? { rotate: 0, y: 0 }
              : isActive
                ? { rotate: [0, -7, 5, 0], y: -1.2 }
                : { rotate: [0, -2, 2, 0], y: 0 }
          }
          transition={
            isActive || prefersReducedMotion
              ? { duration: 0.55, ease: EASE_OUT_EXPO }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ originX: '12px', originY: '5px' }}
        >
          <path d="M6 7.5L4.8 19.2A1.8 1.8 0 0 0 6.6 21H17.4A1.8 1.8 0 0 0 19.2 19.2L18 7.5Z" />
          <motion.path
            d="M8.8 7.5V6A3.2 3.2 0 0 1 15.2 6V7.5"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : isActive
                  ? { y: -0.9 }
                  : { y: 0 }
            }
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          />
          {/* Subtle bag seal / checkout checkmark pulse */}
          <motion.path
            d="M9.8 13.5L11.3 15L14.4 11.8"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            animate={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : isActive
                  ? { pathLength: [0.3, 1], opacity: 1 }
                  : { pathLength: 1, opacity: 0.85 }
            }
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          />
        </motion.svg>
      );

    case 'Rocket':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
        >
          <motion.g
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0 }
                : isActive
                  ? { x: 1.5, y: -1.8 }
                  : { x: [0, 0.5, 0], y: [0, -0.9, 0] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.35, ease: EASE_OUT_EXPO }
                : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path d="M5.5 14.5C5.5 14.5 7 9.5 13.5 5.5C16.2 3.8 19 4 19 4C19 4 19.2 6.8 17.5 9.5C13.5 16 8.5 17.5 8.5 17.5L5.5 14.5Z" />
            <path d="M10.5 16.5L10.5 19.5L7.5 17" />
            <path d="M6.5 12.5L3.5 12.5L6 15.5" />
            <circle cx="14.2" cy="9.2" r="1.2" className="text-[#2563EB] dark:text-[#60A5FA]" />
          </motion.g>
          {/* Animated upward propulsion streak */}
          <motion.path
            d="M4.2 19.8L6.8 17.2"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            animate={
              prefersReducedMotion
                ? { opacity: 0.85, pathLength: 1 }
                : isActive
                  ? { opacity: [0.35, 1, 0.7], pathLength: [0.4, 1] }
                  : { opacity: [0.35, 0.85, 0.35], pathLength: [0.6, 1, 0.6] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.35, ease: EASE_OUT_EXPO }
                : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </svg>
      );

    case 'Layers':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
        >
          {/* Top UI layer */}
          <motion.path
            d="M12 3.8L3.5 8.2L12 12.6L20.5 8.2Z"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : isActive
                  ? { y: -1.4 }
                  : { y: [0, -0.65, 0] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.32, ease: EASE_OUT_EXPO }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          />
          {/* Middle interface plane */}
          <motion.path
            d="M3.5 12.2L12 16.6L20.5 12.2"
            className="text-[#2563EB] dark:text-[#60A5FA]"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : isActive
                  ? { y: 0 }
                  : { y: 0 }
            }
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          />
          {/* Bottom foundation plane */}
          <motion.path
            d="M3.5 16.2L12 20.6L20.5 16.2"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : isActive
                  ? { y: 1.3 }
                  : { y: [0, 0.65, 0] }
            }
            transition={
              isActive || prefersReducedMotion
                ? { duration: 0.32, ease: EASE_OUT_EXPO }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </svg>
      );

    case 'RefreshCw':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={baseIconClass}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? { rotate: 0 }
              : { rotate: refreshSpins * 180 }
          }
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <path d="M20 5V9.5H15.5" className="text-[#2563EB] dark:text-[#60A5FA]" />
          <path d="M4 19V14.5H8.5" />
          <path d="M19.5 9.5A8 8 0 0 0 6.3 6.3L4 8.5" />
          <path d="M4.5 14.5A8 8 0 0 0 17.7 17.7L20 15.5" />
        </motion.svg>
      );
  }
}
