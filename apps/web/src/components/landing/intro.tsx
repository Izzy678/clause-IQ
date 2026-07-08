import { FadeIn } from "../fade-in";

export function Intro() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-28 lg:py-36">
      <FadeIn>
        <p className="text-sm font-medium tracking-widest text-accent uppercase">
          What is ClauseIQ
        </p>
        <h2 className="display mt-6 text-3xl text-primary-text sm:text-4xl lg:text-[2.75rem]">
          Legal documents are long, dense, and easy to misread. ClauseIQ turns
          hours of careful review into a few clear minutes.
        </h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-secondary-text">
          Upload a contract, NDA, lease, or policy and ClauseIQ analyzes it
          instantly—surfacing what matters, explaining it in everyday language,
          and pointing out the parts worth a second look. It doesn&apos;t
          replace your judgment. It gives you a running start.
        </p>
      </FadeIn>
    </section>
  );
}
