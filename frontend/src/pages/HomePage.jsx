// src/pages/HomePage.jsx
import React from 'react';
import Hero from '../components/Hero';
import Explore from '../components/Explore';
import Testimonials from '../components/Testimonials';

import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Explore />
      <Testimonials />

      <Contact />
    </>
  );
};

export default HomePage;