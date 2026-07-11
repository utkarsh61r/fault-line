'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Seismograph from './Seismograph';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion ? {} : { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="top" className="mx-auto max-w-content px-5 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
      <motion.div className="max-w-[760px]" variants={container} initial="hidden" animate="visible">
        <motion.p variants={item} className="eyebrow">
          API contract monitoring
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-[2.2rem] font-semibold leading-[1.12] sm:text-[2.8rem] lg:text-[3.6rem]"
        >
          Every API drifts.
          <br />
          Most teams find out from an <em className="italic text-amber">angry Slack message.</em>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-[60ch] text-[1rem] leading-relaxed text-paper-dim sm:text-[1.15rem]"
        >
          Faultline fingerprints the actual shape of every response your services send, and flags the moment
          it changes &mdash; a field turning nullable, a key vanishing, a type quietly swapping. No schema files
          to maintain. No OpenAPI spec required.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
          <a href="#start" className="btn-primary btn-lg">
            Watch your first endpoint — free
          </a>
          <a href="#demo" className="btn-text">
            See a live diff ↓
          </a>
        </motion.div>
      </motion.div>

      <Seismograph />
    </section>
  );
}
