import { FadeIn } from "../fade-in";

export function Closing() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 text-center lg:py-36">
      <FadeIn>
        <h2 className="display text-4xl text-primary-text sm:text-5xl lg:text-6xl">
          Read the fine print,
          <br />
          in a fraction of the time.
        </h2>
        <div className="mt-10">
          <a
            href="#product"
            className="inline-flex items-center justify-center rounded-full bg-primary-text px-8 py-4 text-sm font-medium text-background transition-all duration-300 hover:bg-primary-text/85"
          >
            Analyze a document
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
