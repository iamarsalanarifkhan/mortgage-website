import { CTASection } from "./components/home/CTASection"
import { FAQSection } from "./components/home/FAQSection"
import { HeroSection } from "./components/home/HeroSection"
import { HowItWorks } from "./components/home/HowItWorks"
import { ProductsSection } from "./components/home/ProductsSection"
import { WhyChooseUs } from "./components/home/WhyChooseUs"

const Home = () => {
  return (
    <main>
      <HeroSection />
      <ProductsSection />
      <WhyChooseUs />
      <HowItWorks />
      <FAQSection />
      <CTASection />
    </main>
  )
}

export default Home