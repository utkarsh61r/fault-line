'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { href: '#product', label: 'Product' },
  { href: '#how', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
];

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-amber shrink-0" aria-hidden="true">
      <path
        d="M1 11h4l2-7 4 14 3-10 2 6h5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center gap-8 px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold" aria-label="Faultline home">
          <Mark />
          Faultline
        </a>

        <nav className="mr-auto ml-2 hidden gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-paper-dim transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a href="#start" className="btn-ghost">Sign in</a>
          <a href="#start" className="btn-primary">Start monitoring</a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Open menu"
          aria-expanded={open}
          className="ml-auto flex flex-col gap-1 p-2 md:hidden"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
            className="h-0.5 w-5 rounded-full bg-paper"
          />
          <motion.span
            animate={{ opacity: open ? 0 : 1 }}
            className="h-0.5 w-5 rounded-full bg-paper"
          />
          <motion.span
            animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
            className="h-0.5 w-5 rounded-full bg-paper"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-hairline md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-5 pt-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-[0.98rem] text-paper-dim"
                >
                  {link.label}
                </a>
              ))}
              <a href="#start" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
                Start monitoring
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
