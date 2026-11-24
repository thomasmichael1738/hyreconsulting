import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, PageIntro } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute('/contact')({ head: () => pageHead('Let’s Talk', 'Start a conversation with hyre. about your next great hire or your next career opportunity.'), component: Contact });
function Contact() { return <><PageIntro label="LET’S TALK" title="A good conversation." emphasis="A great beginning." copy="Whether you’re building an exceptional team or exploring your next opportunity, we’d love to understand what comes next for you." /><section className="section-wrap form-section"><div><Eyebrow>START SOMETHING GOOD</Eyebrow><h2>People first.<br /><em>Always.</em></h2><p>Tell us what’s on your mind. A new role, a hiring challenge or the ambition to build something better.</p></div><EnquiryForm /></section></>; }