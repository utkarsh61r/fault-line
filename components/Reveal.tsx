'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
  id?: string;
};

/**
 * Fades + rises content into view once, the first time it crosses the
 * viewport. Centralized here so every section shares one easing curve
 * and one threshold instead of hand-rolled IntersectionObservers.
 */
export default function Reveal({ children, delay = 0, y = 18, className, as = 'div', id }: RevealProps) {
  const Component = motion[as];
  const shouldReduceMotion = useReducedMotion();
  const distance = shouldReduceMotion ? 0 : y;
  const duration = shouldReduceMotion ? 0.01 : 0.6;

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: { opacity: 0, y: distance }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration, delay: shouldReduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
