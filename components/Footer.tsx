function Mark() {
  return (
    <svg width="18" height="18" viewBox="0 0 22 22" fill="none" className="text-amber" aria-hidden="true">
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

const columns = [
  { title: 'Product', links: [['Overview', '#product'], ['How it works', '#how'], ['Pricing', '#pricing']] },
  { title: 'Company', links: [['About', '#'], ['Careers', '#'], ['Contact', '#']] },
  { title: 'Resources', links: [['Docs', '#'], ['Status', '#'], ['Changelog', '#']] },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline pt-14">
      <div className="mx-auto grid max-w-content gap-10 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <span className="flex items-center gap-2 font-display text-lg font-bold">
            <Mark />
            Faultline
          </span>
          <p className="mt-3.5 max-w-[30ch] text-[0.88rem] leading-relaxed text-paper-dim">
            Contract drift monitoring for APIs that change faster than their docs.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-2.5">
            <h4 className="mb-1 font-mono text-[0.78rem] uppercase tracking-wide text-paper-dim">{col.title}</h4>
            {col.links.map(([label, href]) => (
              <a key={label} href={href} className="text-[0.9rem] text-paper-dim transition-colors hover:text-paper">
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-hairline px-5 py-5 text-center text-[0.82rem] text-paper-dim sm:px-8">
        © 2026 Faultline. Built for teams tired of finding out from support.
      </div>
    </footer>
  );
}
