import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Experience } from '../components/sections/Experience';
import { Projects } from '../components/sections/Projects';
import { Achievements } from '../components/sections/Achievements';
import { Services } from '../components/sections/Services';
import { Team } from '../components/sections/Team';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Bhupendra Balapure — Full Stack Laravel Developer & React Developer</title>
        <meta
          name="description"
          content="Bhupendra Balapure — Full Stack Laravel Developer with 4+ years of experience building healthcare platforms, business websites, real estate portals, booking systems, and modern web applications."
        />
      </Helmet>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Services />
      <Team />
      <Contact />
    </>
  );
}
