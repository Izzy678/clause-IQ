import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { Intro } from "@/components/landing/intro";
import { Capabilities } from "@/components/landing/capabilities";
import { ProductInUse } from "@/components/landing/product-in-use";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Closing } from "@/components/landing/closing";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Capabilities />
        <ProductInUse />
        <HowItWorks />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
