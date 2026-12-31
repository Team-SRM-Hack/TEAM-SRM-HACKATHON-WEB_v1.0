import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import HeroSection from "../components/hero/HeroSection";
import About from "../components/about/About";
import Contact from "../components/contact/Contact";
import scrollToSection from "../components/common/scrollToSection";

const Home = () => {
  const { state } = useLocation();

  useEffect(() => {
    if (!state?.scrollTo) return;
    const timer = setTimeout(() => scrollToSection(state.scrollTo), 50);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <div>
      <Navbar />

      <div data-section="home">
        <HeroSection />
      </div>

      <div data-section="about">
        <About />
      </div>

      <div data-section="contact">
        <Contact />
      </div>
    </div>
  );
};

export default Home;
