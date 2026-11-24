import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [{ to: '/', label: 'Home' }, { to: '/employers', label: 'For Employers' }, { to: '/candidates', label: 'For Candidates' }, { to: '/approach', label: 'Our Approach' }, { to: '/about', label: 'About' }] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: state => state.location.pathname });
  return <header className="site-header"><div className="header-inner"><Link to="/" className="wordmark" aria-label="hyre. home" onClick={() => setOpen(false)}>hyre<span>.</span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <Link to={link.to} key={link.to} className={pathname === link.to ? 'nav-link active' : 'nav-link'}>{link.label}</Link>)}</nav><Button asChild variant="editorial" className="header-cta"><Link to="/contact">Let’s Talk <ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight /></Link>)}<Link to="/contact" onClick={() => setOpen(false)}>Let’s Talk <ArrowUpRight /></Link></nav>}</header>;
}
export function Footer() {
  return <footer className="site-footer section-wrap"><div className="footer-top"><Link to="/" className="footer-wordmark">hyre<span>.</span></Link><p>Intelligent recruitment.<br />Human decisions.<br />Better hires.</p><div className="footer-nav">{links.map(link => <Link to={link.to} key={link.to}>{link.label}</Link>)}<Link to="/contact">Contact <ArrowUpRight size={14} /></Link></div><div className="footer-contact"><span className="eyebrow">START A CONVERSATION</span><Link to="/contact" className="text-link">Get in touch <ArrowUpRight size={16} /></Link><span className="placeholder-contact">Contact details to be added</span><span className="placeholder-contact">Social links to be added</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} hyre. All rights reserved.</span><span>RECRUITMENT, REIMAGINED.</span><a href="#top" aria-label="Back to top">Back to top ↑</a></div></footer>;
}