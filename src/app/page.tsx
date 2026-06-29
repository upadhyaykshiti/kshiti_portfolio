import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TechMarquee from '@/components/TechMarquee';
import Skills from '@/components/Skills';
import Proficiency from '@/components/Proficiency';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import ThreeBackground from '@/components/ThreeBackground';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ThreeBackground />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Skills />
        <Proficiency />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
