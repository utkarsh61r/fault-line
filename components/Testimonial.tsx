import Reveal from './Reveal';

export default function Testimonial() {
  return (
    <section className="px-5 py-14 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-[740px] text-center">
        <p aria-hidden="true" className="font-display text-[3.5rem] leading-none text-amber">
          &ldquo;
        </p>
        <p className="font-display text-[1.15rem] font-medium leading-relaxed sm:text-[1.5rem]">
          We had a field silently go nullable for two weeks before Faultline. Now it&apos;s a Slack message
          within a minute, tagged with exactly which three services care. It&apos;s the boring kind of
          monitoring you actually want.
        </p>
        <p className="mt-6 font-mono text-[0.9rem] text-paper-dim">Priya Nair &nbsp;·&nbsp; Staff Engineer, Loopcart</p>
      </Reveal>
    </section>
  );
}
