import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Featured from './components/Featured';
import Process from './components/Process';
import ComingSoon from './components/ComingSoon';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <main id="top" className="text-charcoal">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Featured />
      <Process />
      <ComingSoon />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
