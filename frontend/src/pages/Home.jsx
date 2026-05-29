import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Brands from '../components/Brands';
import Projects from '../components/Projects';
import WhyChooseUs from '../components/WhyChooseUs';
import MissionValues from '../components/MissionValues';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div className="bg-gray-950">
      <Hero />
      <About />
      <Services />
      <Brands />
      <Projects />
      <WhyChooseUs />
      <MissionValues />
      <CTA />
    </div>
  );
};

export default Home;
