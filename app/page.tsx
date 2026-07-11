import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import IncidentLog from '@/components/IncidentLog';
import ProductDemo from '@/components/ProductDemo';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import Integrations from '@/components/Integrations';
import Testimonial from '@/components/Testimonial';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <IncidentLog />
        <ProductDemo />
        <HowItWorks />
        <Features />
        <Integrations />
        <Testimonial />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
