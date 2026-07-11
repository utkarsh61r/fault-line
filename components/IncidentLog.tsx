import Reveal from './Reveal';

const entries = [
  {
    time: 'Fri 4:58pm',
    title: 'Shipped right before the weekend',
    body: "A response field went from required to optional in a routine refactor. Nobody flagged it in review — it wasn't a breaking change to the code, only to the contract.",
  },
  {
    time: 'no changelog entry',
    title: "The consumer wasn't in the room",
    body: "The team that owns the mobile app depends on that field. They don't watch this repo's PRs, and there was nothing to watch anyway — it compiled fine.",
  },
  {
    time: 'caught by support, 3 days later',
    title: 'Someone else found it first',
    body: 'Checkout started failing for users without a saved phone number. Support noticed the pattern before engineering did. The fix took ten minutes; finding it took three days.',
  },
];

export default function IncidentLog() {
  return (
    <section className="mt-16 bg-paper-bg py-16 text-paper-ink sm:mt-24 sm:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <p className="eyebrow !text-[#9C4F1F]">the incident log every backend team recognizes</p>

        <div className="mt-7 grid gap-8 md:grid-cols-3">
          {entries.map((entry, i) => (
            <Reveal key={entry.time} delay={i * 0.1} as="article" className="border-t-2 border-paper-ink pt-4">
              <span className="mb-2.5 block font-mono text-[0.78rem] text-[#6B6252]">{entry.time}</span>
              <h3 className="mb-2.5 font-display text-[1.15rem] font-semibold">{entry.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-[#514C42]">{entry.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
