'use client';

import { motion, useReducedMotion } from 'framer-motion';

const tools = ['Slack', 'GitHub', 'Linear', 'PagerDuty', 'Datadog', 'Postman'];
const row = [...tools, ...tools]; // duplicated once for a seamless loop

export default function Integrations() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden py-14 text-center">
      <p className="mb-6 text-[0.9rem] text-paper-dim">Works with the tools your team already has open</p>
      <div className="relative mx-auto max-w-content [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max gap-10 font-mono text-[0.95rem] text-paper-dim"
          animate={shouldReduceMotion ? { x: 0 } : { x: ['0%', '-50%'] }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          {row.map((tool, i) => (
            <span key={`${tool}-${i}`} className="shrink-0">
              {tool}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
