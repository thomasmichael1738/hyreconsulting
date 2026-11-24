import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Closing, Eyebrow, Method, Services } from "@/components/site/sections";
import { differences, pageHead } from "@/lib/site-content";
import architecture from "@/assets/architecture.asset.json";
import professional from "@/assets/professional.asset.json";

export const Route = createFileRoute("/")({ head: () => pageHead("Intelligent recruitment. Human decisions.", "hyre. connects ambitious businesses with exceptional talent through intelligent technology and human recruitment expertise."), component: Index });
function Index() {
  return <>
    <section className="hero section-wrap"><div className="hero-kicker"><Eyebrow>INTELLIGENT RECRUITMENT / HUMAN EXPERTISE</Eyebrow><span>GOOD PEOPLE. GREAT POSSIBILITIES.</span></div><h1>THE RIGHT PEOPLE.<span className="hero-title-line"><span>CHANGE <em>EVERYTHING.</em></span><ArrowUpRight className="hero-arrow" /></span></h1><div className="hero-photo"><img src={architecture.url} alt="Two professionals walking through a contemporary architectural colonnade" fetchPriority="high" /><span className="photo-label">RECRUITMENT, REIMAGINED.</span><span className="photo-index">A HUMAN APPROACH / 001</span></div><div className="hero-bottom"><p>Finding exceptional talent shouldn’t be left to chance. We combine intelligent technology and human expertise to help ambitious businesses build exceptional teams.</p><div className="hero-actions"><Button asChild variant="editorial"><Link to="/employers">Find Your Talent <ArrowUpRight /></Link></Button><Button asChild variant="editorialOutline"><Link to="/approach">Discover Our Approach <ArrowUpRight /></Link></Button></div></div></section>
    <section className="brand-statement section-wrap"><Eyebrow>THE PEOPLE MAKE THE DIFFERENCE</Eyebrow><div><h2>Great companies are built<br />by <em>exceptional people.</em></h2><p>We believe recruitment should be more thoughtful, more intelligent and more human. That’s why we approach every search with a combination of technology, experience and genuine understanding.</p></div></section>
    <Services /><Method />
    <section className="section-wrap difference-section"><div><Eyebrow>THE DIFFERENCE / 03</Eyebrow><h2>A smarter approach to finding <em>exceptional people.</em></h2></div><div className="difference-list">{differences.map((item, i) => <article key={item.title}><span>0{i + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>
    <section className="candidate-section"><div className="section-wrap candidate-inner"><div className="candidate-image"><img src={professional.url} alt="A professional looking towards her next opportunity" loading="lazy" /></div><div className="candidate-copy"><Eyebrow>FOR THE NEXT CHAPTER / 04</Eyebrow><h2>Your next opportunity deserves <em>a better introduction.</em></h2><p>Your career is more than a list of qualifications. We help ambitious professionals connect with opportunities that reflect their experience, ambitions and potential.</p><Button asChild variant="editorialOutline"><Link to="/candidates">Explore Opportunities <ArrowUpRight /></Link></Button></div></div></section><Closing />
  </>;
}
