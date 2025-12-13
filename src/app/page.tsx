import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Marketplace from '@/components/sections/marketplace';
import Pricing from '@/components/sections/pricing';
import Testimonials from '@/components/sections/testimonials';
import Partners from '@/components/sections/partners';
import Events from '@/components/sections/events';
import FAQ from '@/components/sections/faq';
import Careers from '@/components/sections/careers';
import Contact from '@/components/sections/contact';
import ThreeCanvas from '@/components/three-canvas';
import ThreeBackground from '@/components/three-background';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <ThreeCanvas />
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Marketplace />
        <Pricing />
        <Testimonials />
        <div className="relative">
          <ThreeBackground />
          <Partners />
        </div>
        <Events />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
