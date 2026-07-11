'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';

const lines = [
  { text: '{', warn: false },
  { text: '  "order_id": "ord_9F21A",', warn: false },
  { text: 'user_phone', warn: true },
  { text: '  "total": 128.40,', warn: false },
  { text: '  "currency": "USD"', warn: false },
  { text: '}', warn: false },
];

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const line = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function ProductDemo() {
  return (
    <section id="product" className="py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-content gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow">how it looks in practice</p>
          <h2 className="font-display text-[1.7rem] font-semibold sm:text-[2.4rem]">
            You don&apos;t review a diff. Faultline reviews it for you.
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-paper-dim">
            Every response is fingerprinted &mdash; types, nullability, key presence, enum values. When the
            shape changes, you get the exact diff, which consumers are exposed, and how risky it is, before
            it ships anywhere near production traffic.
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            <li className="relative pl-5 text-[0.96rem] leading-relaxed text-paper-dim before:absolute before:left-0 before:top-[0.55em] before:h-0.5 before:w-2 before:bg-amber">
              <strong className="text-paper">Shape fingerprinting</strong> — tracks field types and nullability
              across every response, not just status codes.
            </li>
            <li className="relative pl-5 text-[0.96rem] leading-relaxed text-paper-dim before:absolute before:left-0 before:top-[0.55em] before:h-0.5 before:w-2 before:bg-amber">
              <strong className="text-paper">Consumer-aware risk</strong> — tells you which of your own
              frontends or downstream services actually read the field that changed.
            </li>
            <li className="relative pl-5 text-[0.96rem] leading-relaxed text-paper-dim before:absolute before:left-0 before:top-[0.55em] before:h-0.5 before:w-2 before:bg-amber">
              <strong className="text-paper">Zero config</strong> — no OpenAPI spec, no schema file to keep in
              sync. Faultline learns the shape from real traffic.
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} id="demo" className="rounded-[10px] border border-hairline bg-ink-raised shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-1.5 border-b border-hairline px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="ml-3 font-mono text-[0.78rem] text-paper-dim">GET /v1/checkout/summary</span>
          </div>

          <motion.pre
            variants={list}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="overflow-x-auto px-5 pb-2 pt-5 font-mono text-[0.88rem] leading-[1.85] text-paper-dim"
          >
            <code>
              {lines.map((l, i) =>
                l.warn ? (
                  <motion.span key={i} variants={line} className="block rounded bg-amber/10 pr-2">
                    {'  "'}
                    {l.text}
                    {'": '}
                    <span className="mr-1.5 text-[#E0846B] line-through opacity-70">&quot;+1 415 555 0132&quot;</span>
                    <span className="font-semibold text-amber">null</span>,
                  </motion.span>
                ) : (
                  <motion.span key={i} variants={line} className="block">
                    {l.text}
                  </motion.span>
                )
              )}
            </code>
          </motion.pre>

          <div className="flex items-center gap-3 border-t border-hairline px-4 py-3.5">
            <span className="rounded-md bg-amber-dim px-2.5 py-1 font-mono text-[0.72rem] text-amber">type change</span>
            <span className="font-mono text-[0.78rem] text-paper-dim">3 consumers affected · checkout-web, ios-app, +1</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
