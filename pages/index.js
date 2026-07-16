import Seo from "@/components/seo/Seo";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import ActivityTrail from "@/components/sections/ActivityTrail";
import UiIdeas from "@/components/sections/UiIdeas";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Seo />
      <Hero />
      <Spacer />
      <About />
      <Spacer />
      <Experience />
      <Spacer />
      <Projects />
      <Spacer />
      <ActivityTrail />
      <Spacer />
      <UiIdeas />
      <Spacer />
      <Blog />
      <Spacer />
      <Contact />
    </>
  );
}

function Spacer() {
  return <div aria-hidden="true" style={{ height: "var(--space-2xl)" }} />;
}
