import type { Variants } from 'motion/react';

export const fadeIn = (
  direction: 'up' | 'down' | 'left' | 'right',
  delay = 0
): Variants => {
  return {
    hidden: {
      y: direction === 'up' ? 28 : direction === 'down' ? -28 : 0,
      opacity: 0,
      x: direction === 'left' ? 32 : direction === 'right' ? -32 : 0,
      transition: {
        type: 'tween',
        duration: 0.45,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };
};
