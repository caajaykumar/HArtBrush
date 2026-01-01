'use client';

import { type PropsWithChildren } from 'react';
import { motion, type MotionProps, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp } from '../lib/motion';

type Props = PropsWithChildren<
  {
    className?: string;
    once?: boolean;
    amount?: number;
    delay?: number;
  } & MotionProps
>;

export default function Reveal({
  children,
  className,
  once = true,
  amount = 0.15,
  delay,
  ...rest
}: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      transition={delay != null ? { delay } : undefined}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
