export const easePremium: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easePremium },
  },
};

export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.10,
      delayChildren: 0.05,
    },
  },
};
