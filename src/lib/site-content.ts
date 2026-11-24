export const services = [
  { number: "01", title: "Executive Search", description: "Identifying exceptional leadership and senior professionals who can shape the future of your organisation." },
  { number: "02", title: "Talent Acquisition", description: "Helping businesses attract and secure the right people through a structured, intelligent recruitment process." },
  { number: "03", title: "AI-Enabled Recruitment", description: "AI-assisted sourcing, intelligent candidate matching and data-driven insights make recruitment more efficient and targeted." },
];
export const stages = [
  { number: "01", title: "Understand", description: "We learn about your organisation, its culture, objectives and hiring requirements.", detail: "Every search starts with a conversation. We look beyond a job description to understand the people, priorities and context that make your organisation unique." },
  { number: "02", title: "Discover", description: "AI-assisted sourcing and talent intelligence help identify relevant candidates.", detail: "Technology broadens our view of the talent landscape. We combine relevant experience, capabilities and career ambitions to identify meaningful possibilities, not just keyword matches." },
  { number: "03", title: "Evaluate", description: "Structured assessment and human expertise help determine candidate suitability.", detail: "Our recruitment professionals bring judgement to the shortlist. Thoughtful conversations and structured assessment explore motivation, experience and alignment with the opportunity." },
  { number: "04", title: "Connect", description: "We facilitate meaningful introductions and support the recruitment process through to placement.", detail: "We bring people and businesses together with clarity and care, supporting the interview process, feedback and the conversations that lead to a confident hiring decision." },
];
export const differences = [
  { title: "Intelligent matching", description: "Technology helps identify candidates whose experience and capabilities align with the role." },
  { title: "Less noise", description: "Relevant candidates. Thoughtful shortlists. Not an inbox full of unsuitable profiles." },
  { title: "Human judgement", description: "AI supports the process. Experienced people bring context, understanding and judgement." },
  { title: "Better connections", description: "Meaningful relationships between ambitious companies and exceptional professionals." },
];
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} — hyre.` }, { name: "description", content: description }, { property: "og:title", content: `${title} — hyre.` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}