import Reveal from './Reveal';

export default function CTA() {
  return (
    <section id="start" className="mx-auto max-w-content px-5 py-20 text-center sm:px-8 sm:py-28 lg:py-36">
      <Reveal>
        <h2 className="font-display text-[2rem] font-semibold leading-tight sm:text-[2.6rem] lg:text-[3rem]">
          Your API is drifting right now.
          <br />
          Find out where.
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-9 inline-block">
        <a href="#" className="btn-primary btn-lg">
          Start monitoring — free
        </a>
      </Reveal>
      <p className="mt-5 text-[0.88rem] text-paper-dim">No credit card. One endpoint, five minutes.</p>
    </section>
  );
}
