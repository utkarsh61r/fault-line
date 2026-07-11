import Reveal from './Reveal';

const steps = [
  {
    num: '01',
    title: 'Point it at an endpoint',
    body: 'Give Faultline a URL or drop one line into your existing middleware. It starts observing real responses immediately.',
  },
  {
    num: '02',
    title: 'It fingerprints every shape',
    body: "Faultline builds a live model of every field's type, nullability, and enum values from actual traffic — no spec required.",
  },
  {
    num: '03',
    title: 'Get the diff, not the noise',
    body: 'The moment a shape changes, you get the exact field, the risk, and the consumers exposed — in Slack, a webhook, or the dashboard.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-content px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-32">
      <p className="eyebrow mx-auto w-fit">how it works</p>
      <h2 className="font-display text-[1.7rem] font-semibold sm:text-[2.4rem]">Three steps. No YAML.</h2>

      <ol className="mt-14 grid gap-10 text-left md:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.num} as="li" delay={i * 0.12} className="border-t border-hairline pt-5">
            <span className="mb-3.5 block font-mono text-[0.85rem] text-amber">{step.num}</span>
            <h3 className="mb-2.5 font-display text-[1.2rem] font-semibold">{step.title}</h3>
            <p className="text-[0.95rem] leading-relaxed text-paper-dim">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
