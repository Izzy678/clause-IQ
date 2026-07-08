import { FadeIn } from "../fade-in";

const steps = [
  {
    number: "01",
    title: "Upload",
    description:
      "Drop in a contract, NDA, lease, or policy—PDF, DOCX, or plain text.",
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "ClauseIQ reads the whole document, extracting clauses, obligations, and risks as it goes.",
  },
  {
    number: "03",
    title: "Review",
    description:
      "Get a structured report you can read in minutes, revisit later, or take to a professional.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-dark-section py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <h2 className="display max-w-2xl text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
            Three steps, start to finish.
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 120}>
              <div className="border-t border-white/15 pt-6">
                <div className="font-serif text-2xl text-secondary-accent">
                  {step.number}
                </div>
                <h3 className="mt-4 font-serif text-2xl text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
