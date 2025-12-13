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

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Marketplace />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
