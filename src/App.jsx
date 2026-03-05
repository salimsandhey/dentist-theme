import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import AdvancedImplants from './components/AdvancedImplants';
import Treatments from './components/Treatments';
import Trust from './components/Trust';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-[#333] bg-[#fafafa]">
      <Header />
      <Hero />
      <About />
      <Services />
      <AdvancedImplants />
      <Treatments />
      <Trust />
      <Doctors />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
