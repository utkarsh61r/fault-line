'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';

const features = [
  { glyph: '⌁', title: 'Shape fingerprinting', body: 'Every response is hashed by structure, not content — so you catch schema drift, not noisy data changes.' },
  { glyph: '◆', title: 'Consumer-aware risk', body: 'Faultline knows which internal services and clients touch each field, so alerts are ranked by actual blast radius.' },
  { glyph: '▤', title: 'Drift timeline', body: 'A full history of every shape change on every endpoint, searchable by field, consumer, or date.' },
  { glyph: '⇄', title: 'Replay past drifts', body: 'Re-run any historical diff against your current contract to confirm a regression is actually fixed.' },
  { glyph: '⎘', title: 'Alerts where you work', body: 'Slack, webhook, or PagerDuty — routed by severity, not fired for every cosmetic change.' },
  { glyph: '⌘', title: 'Zero-config setup', body: 'No OpenAPI spec to maintain in parallel with your code. Faultline learns the contract from what you actually ship.' },
];

export default function Features() {
  return (
    <section className="bg-ink-raised py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-content gap-px overflow-hidden rounded-[10px] border border-hairline bg-hairline px-5 sm:px-8 md:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08} className="bg-ink-raised p-8">
            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
              <span className="mb-4 inline-block font-mono text-[1.3rem] text-amber">{f.glyph}</span>
              <h3 className="mb-2 font-display text-[1.05rem] font-semibold">{f.title}</h3>
              <p className="text-[0.92rem] leading-relaxed text-paper-dim">{f.body}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
