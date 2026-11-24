import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, stages } from "@/lib/site-content";

export function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span className="status-dot" />{children}</div>; }
export function Services() {
  return <section className="section-wrap services-section"><Eyebrow>WHAT WE DO / 01</Eyebrow><div className="section-heading"><h2>Finding talent.<br /><em>Building possibilities.</em></h2><p>For the people who move<br />your business forward.</p></div><div className="services-grid">{services.map(service => <Link key={service.number} to="/employers" className="service-item"><div className="service-top"><span className="big-number">{service.number}</span><ArrowUpRight size={27} /></div><h3>{service.title}</h3><p>{service.description}</p><span className="text-link">Explore service <ArrowUpRight size={15} /></span></Link>)}</div></section>;
}
export function Method({ detailed = false }: { detailed?: boolean }) {
  return <section className="method-section"><div className="section-wrap"><Eyebrow>THE hyre. METHOD / 02</Eyebrow><div className="section-heading"><h2>Technology finds the possibilities.<br /><em>People make the decisions.</em></h2>{!detailed && <Button asChild variant="editorialLight"><Link to="/approach">Our approach <ArrowUpRight /></Link></Button>}</div><div className={detailed ? 'method-detail' : 'method-grid'}>{stages.map(stage => <article className="method-step" key={stage.number}><span className="big-number">{stage.number}</span><div><h3>{stage.title}</h3><p>{stage.description}</p>{detailed && <p>{stage.detail}</p>}</div></article>)}</div></div></section>;
}
export function Closing() {
  return <section className="closing"><div className="section-wrap"><Eyebrow>GOOD PEOPLE. GREAT POSSIBILITIES.</Eyebrow><div className="closing-grid"><h2>LET’S FIND YOUR<br />NEXT GREAT <em>HIRE.</em></h2><div><p>Whether you’re building an exceptional team or exploring your next opportunity, let’s start a conversation.</p><Button asChild variant="editorialLight"><Link to="/contact">Start a Conversation <ArrowUpRight /></Link></Button></div></div></div></section>;
}
export function PageIntro({ label, title, emphasis, copy }: { label: string; title: string; emphasis: string; copy: string }) {
  return <section className="section-wrap page-intro"><Eyebrow>{label}</Eyebrow><h1>{title}<br /><em>{emphasis}</em></h1><p>{copy}</p><span className="intro-index">hyre. / INTELLIGENT RECRUITMENT</span></section>;
}