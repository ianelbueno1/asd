
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Origin from './components/Origin';
import Manifesto from './components/Manifesto';
import Fundamentals from './components/Fundamentals';
import Cycle from './components/Cycle';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollSpy from './components/ScrollSpy';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <Header />
      <ScrollSpy />
      <main>
        <Hero />
        <Origin />
        <Manifesto />
        <Fundamentals />
        <Cycle />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
