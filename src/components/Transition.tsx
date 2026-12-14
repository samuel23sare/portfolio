import { motion } from 'motion/react';

const transitionVariants = {
  initial: {
    x: '100%',
    width: '100%',
  },
  animate: {
    x: '0%',
    width: '0%',
  },
  exit: {
    x: ['0%', '100%'],
    width: ['0%', '100%'],
  },
};

export function Transition() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 bottom-0 right-full w-screen h-screen z-50 bg-[#2e2257] pointer-events-none"
        variants={transitionVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.05, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 bottom-0 right-full w-screen h-screen z-40 bg-[#3b2d71] pointer-events-none"
        variants={transitionVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.14, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 bottom-0 right-full w-screen h-screen z-30 bg-[#4b3792]/90 border-r-2 border-[#F13024]/50 pointer-events-none"
        variants={transitionVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.22, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      />
    </>
  );
}
