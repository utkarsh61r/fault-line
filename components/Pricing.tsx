'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    desc: 'For one service you want to stop worrying about.',
    features: ['1 monitored endpoint', '7-day drift history', 'Slack alerts'],
    cta: 'Start free',
    featured: false,
  },
  {
    name: 'Team',
    price: '$79',
    desc: "For the backend that ships every day and can't review every diff.",
    features: ['Unlimited endpoints', 'Full drift timeline', 'Consumer-aware risk scoring', 'Slack, webhook & PagerDuty routing'],
    cta: 'Start monitoring',
    featured: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    desc: 'For platform teams running this across every service they own.',
    features: ['SSO & audit log', 'Dedicated ingestion region', 'Priority support'],
    cta: 'Talk to us',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-content px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-32">
      <p className="eyebrow mx-auto w-fit">pricing</p>
      <h2 className="font-display text-[1.7rem] font-semibold sm:text-[2.4rem]">
        Start on one endpoint. Stay for all of them.
      </h2>

      <div className="mt-14 grid gap-6 text-left md:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`relative flex h-full flex-col rounded-[10px] border p-8 ${
                plan.featured ? 'border-amber bg-ink-raised' : 'border-hairline'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 rounded-md bg-amber px-2.5 py-1 font-mono text-[0.7rem] text-[#211404]">
                  most teams pick this
                </span>
              )}
              <h3 className="mb-3 font-display text-[1.15rem] font-semibold">{plan.name}</h3>
              <p className="mb-1.5 font-display text-[2.1rem] font-semibold">
                {plan.price}
                {plan.price === '$0' || plan.price === '$79' ? (
                  <span className="font-body text-[0.95rem] text-paper-dim">/mo</span>
                ) : null}
              </p>
              <p className="mb-6 min-h-[44px] text-[0.9rem] leading-relaxed text-paper-dim">{plan.desc}</p>
              <ul className="mb-7 flex flex-grow flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="relative pl-4 text-[0.9rem] text-paper-dim before:absolute before:left-0 before:content-['—'] before:text-teal">
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#start" className={plan.featured ? 'btn-primary justify-center' : 'btn-outline'}>
                {plan.cta}
              </a>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
