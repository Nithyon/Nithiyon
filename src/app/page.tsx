import Hero from "@/components/Hero";
import About from "@/components/About";
import Exploring from "@/components/Exploring";
import WorkHistory from "@/components/WorkHistory";
import Timeline from "@/components/Timeline";
import Extracurriculars from "@/components/Extracurriculars";
import Work from "@/components/Work";
import Essays from "@/components/Essays";
import Shelf from "@/components/Shelf";
import ComingSoonSection from "@/components/ComingSoonSection";
import Inspirations from "@/components/Inspirations";
import Mantra from "@/components/Mantra";
import { SectionDivider } from "@/components/Glyph";

export default function Home() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Exploring />
      <SectionDivider />
      <Inspirations />
      <SectionDivider />
      <Timeline />
      <SectionDivider />
      <WorkHistory />
      <SectionDivider />
      <ComingSoonSection id="thoughts" title="My Writing" glyph="▲" description="Notes and ideas I want to share" detail="This will become a home for research notes, reflections, useful links, and questions I’m still thinking through." />
      <SectionDivider />
      <ComingSoonSection id="work" title="My Creations" glyph="◆" description="Projects I’m building and experimenting with" detail="I’ll add project write-ups here with the problem, approach, technical details, and what I learned from each build." />
      <SectionDivider />
      <ComingSoonSection id="extracurriculars" title="My Extracurriculars" glyph="⬡" description="The communities and side quests I’m part of" detail="This space will collect hackathons, leadership, open-source contributions, communities, and other work beyond coursework." />
      <SectionDivider />
      <ComingSoonSection id="shelf" title="My Shelf" glyph="✦" description="Things I’m reading, watching, and learning from" detail="I’ll use this section to archive books, papers, talks, tools, and links that are worth returning to." />
      <SectionDivider />
      <Mantra />
      <SectionDivider />
    </>
  );
}
