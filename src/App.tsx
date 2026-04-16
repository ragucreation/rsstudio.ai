/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIDo from './components/WhatIDo';
import ProblemsSolved from './components/ProblemsSolved';
import Projects from './components/Projects';
import WhyMe from './components/WhyMe';
import Services from './components/Services';
import Process from './components/Process';
import Impact from './components/Impact';
import Founder from './components/Founder';
import Contact from './components/Contact';
import BigFooter from './components/BigFooter';
import Background3D from './components/Background3D';
import AIAssistant from './components/AIAssistant';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Smooth scroll reveal for sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Custom cursor or other GSAP effects could go here
  }, []);

  return (
    <main className="relative min-h-screen">
      <Background3D />
      <Navbar />
      
      <Hero />
      <WhatIDo />
      <ProblemsSolved />
      <WhyMe />
      <Projects />
      <Services />
      <Process />
      <Impact />
      <Founder />
      <Contact />

      <BigFooter />

      <AIAssistant />
    </main>
  );
}



