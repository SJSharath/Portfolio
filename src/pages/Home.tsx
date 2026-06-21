import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import Certifications from "@/components/Certifications";
import Skills from "@/components/Skills";
import GitHub from "@/components/GitHub";
import LeetCode from "@/components/LeetCode";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CommandPalette from "@/components/CommandPalette";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <CommandPalette />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Leadership />
        <Certifications />
        <Skills />
        <GitHub />
        <LeetCode />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
