
import { useEffect, useState } from "react";

import IntroSequence from "./components/IntroSequence.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WhatIBuild from "./components/WhatIBuild.jsx";
import AIThatActs from "./components/AIThatActs.jsx";
import Experience from "./components/Experience.jsx";
import ProjectCommandCenter from "./components/ProjectCommandCenter.jsx";
import ClientWork from "./components/ClientWork.jsx";
import AIStack from "./components/AIStack.jsx";
import Skills from "./components/Skills.jsx";
import BookSection from "./components/BookSection.jsx";
import CertificationVault from "./components/CertificationVault.jsx";
import AchievementSection from "./components/AchievementSection.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Storage may be unavailable in some browsers.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <div className="theme-root relative min-h-screen bg-background">
      <div className="noise-overlay" />

      <IntroSequence />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <WhatIBuild />
        <AIThatActs />
        <Experience />
        <ProjectCommandCenter />
        <ClientWork />
        <AIStack />
        <Skills />
        <BookSection />
        <CertificationVault />
        <AchievementSection />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
