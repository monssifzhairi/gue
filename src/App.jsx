import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import ProductShowcase from './components/ProductShowcase';
import PromoSection from './components/PromoSection';
import OrderSection from './components/OrderSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <ProductShowcase />
        <PromoSection />
        <OrderSection />
      </main>
      <Footer />
    </div>
  );
}
