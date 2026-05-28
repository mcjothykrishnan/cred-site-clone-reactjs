import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Features from './components/Features';
import NeoPopShowcase from './components/NeoPopShowcase';
import Ratings from './components/Ratings';
import Security from './components/Security';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative w-full bg-black text-white min-h-screen selection:bg-cred-green selection:text-black">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About / Trust Section */}
      <Trust />

      {/* Interactive Features Section */}
      <Features />

      {/* NeoPOP Showcase Playground */}
      <NeoPopShowcase />

      {/* Ratings & Testimonials */}
      <Ratings />

      {/* Security Cards */}
      <Security />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
