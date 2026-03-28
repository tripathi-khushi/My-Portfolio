import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Hero from './components/Hero';
import Biography from './components/Biography';
import Inventory from './components/Inventory';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import GithubPulse from './components/GithubPulse';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-white text-muted min-h-screen">
      <main className="w-full">
        <Hero />
        <Biography />
        <Inventory />
        <Portfolio />
        <Experience />
        <Credentials />
        <GithubPulse />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
