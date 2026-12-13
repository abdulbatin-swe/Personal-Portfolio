import React from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ZoneTransition } from './components/ZoneTransition';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CustomCursor />
      <Navbar />

      <main id="main-content">
        {/* Zone 1: Editorial White */}
        <HeroSection />

        {/* Atmospheric White -> Black Transition */}
        <ZoneTransition direction="white-to-black" />

        {/* Zone 2: Deep Black */}
        <AboutSection />
        <ProjectsSection />
        <EducationSection />

        {/* Atmospheric Black -> White Transition */}
        <ZoneTransition direction="black-to-white" />

        {/* Zone 3: Editorial White */}
        <SkillsSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default App;
