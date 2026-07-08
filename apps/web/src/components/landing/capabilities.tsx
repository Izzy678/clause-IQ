import { FadeIn } from "../fade-in";

const capabilities = [
  {
    title: "Summaries",
    description:
      "A concise overview of what the document is, its purpose, and the points that actually matter.",
  },
  {
    title: "Clause extraction",
    description:
      "Confidentiality, termination, payment, liability, non-compete—identified and organized automatically.",
  },
  {
    title: "Rights & obligations",
    description:
      "See exactly what each party is expected to do, laid out clearly for both sides.",
  },
  {
    title: "Risk flags",
    description:
      "Ambiguous language, one-sided terms, and missing protections—each with a plain explanation and severity.",
  },
  {
    title: "Plain English",
    description:
      "Dense legal language translated into everyday words anyone can follow.",
  },
  {
    title: "Key details",
    description:
      "Parties, effective and expiration dates, payment terms, jurisdiction, and deadlines pulled out for you.",
  },
];

export function Capabilities() {
  return (
    <section className="border-y border-border bg-background-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <h2 className="display max-w-2xl text-3xl text-primary-text sm:text-4xl">
            Everything you need to read a document with confidence.
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, i) => (
            <FadeIn key={item.title} delay={i * 70}>
              <div className="border-t border-border pt-6">
                <h3 className="font-serif text-xl text-primary-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
