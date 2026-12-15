// /llms.txt: a plain-text summary of the portfolio for AI assistants and crawlers
// (see https://llmstxt.org). Generated from src/data/profile.ts, so it stays in sync.
import type { APIRoute } from 'astro';
import { person, seo, about, skills, experience, cases, education, training } from '../data/profile';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const label = (ym: string | null) => {
  if (!ym) return 'Present';
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

export const GET: APIRoute = ({ site }) => {
  const url = site?.href ?? '/';
  const lines = [
    `# ${person.name}`,
    '',
    `> ${seo.description}`,
    '',
    `${person.role}. ${person.availability}`,
    '',
    '## Contact',
    `- Email: ${person.email}`,
    ...(person.showPhone ? [`- Phone: ${person.phone}`] : []),
    `- LinkedIn: ${person.linkedin}`,
    `- Portfolio: ${url}`,
    '',
    '## About',
    about.statement,
    '',
    ...about.paragraphs.flatMap((p) => [p, '']),
    '## Experience',
    ...experience.flatMap((j) => [
      `### ${j.title}, ${j.company}${j.legalName ? ` (${j.legalName})` : ''}`,
      `${label(j.start)} – ${label(j.end)} · Client: ${j.client}`,
      ...j.points.map((p) => `- ${p.area}: ${p.text}`),
      '',
    ]),
    '## Skills',
    ...skills.groups.map((g) => `- ${g.name}: ${g.items.join(', ')}`),
    '',
    '## Case notes: how I troubleshoot',
    ...cases.map((c) => `- [${c.title}](${url}#case-${c.id}): ${c.symptom}`),
    '',
    '## Education & training',
    `- ${education.degree}, ${education.school}, ${education.years} (${education.score})`,
    ...training.map((t) => `- ${t.name}, ${t.issuer}${t.year ? `, ${t.year}` : ''}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
