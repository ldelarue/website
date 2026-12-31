import {readFileSync} from 'node:fs';
import {content} from './content.mjs';

const skillIcons = {Backend: 'code-xml', Data: 'database', Quality: 'shield-check', Concurrency: 'network', Cloud: 'cloud', 'CI/CD & GitOps': 'git-branch', SRE: 'activity'};

const highlights = [
  'Automatisation de la remédiation', 'automated remediation',
  'FastAPI', 'Google Cloud', 'Pydantic', 'GitHub Actions', 'Kubernetes',
  'providers Terraform en Go', 'Terraform providers in Go',
  'framework Python', 'Python framework', 'Docs as Code',
  'standards Python', 'Python coding standards', 'PostgreSQL', 'SQL',
  'Tests unitaires', 'Unit', 'Tests de contrat', 'contract tests',
  'compatibilité ascendante', 'backward compatibility', 'WebSocket', 'WebSockets', 'goroutines',
  'accompagnement des contributeurs', 'guided international contributors',
  'Mentorat', 'Mentoring', 'revues de code', 'code reviews',
];
const highlightPattern = new RegExp(highlights.map(RegExp.escape).join('|'), 'gu');

function emphasize(text) {
  return text.replace(highlightPattern, '<strong>$&</strong>');
}

function icon(name) {
  const svg = name === 'glider'
    ? `<svg viewBox="0 0 22 22" fill="currentColor">
        <rect x="8" y="0" width="6" height="6"/>
        <rect x="16" y="8" width="6" height="6"/>
        <rect x="0" y="16" width="6" height="6"/>
        <rect x="8" y="16" width="6" height="6"/>
        <rect x="16" y="16" width="6" height="6"/>
      </svg>`
    : readFileSync(`node_modules/lucide-static/icons/${name}.svg`, 'utf8');
  return `<span aria-hidden="true">${svg}</span>`;
}

export function render(lang, role = 'general', figures = false) {
  const cv = content(lang, role, figures);
  const english = lang === 'en';
  const print = english ? 'Print / Save PDF' : 'Imprimer / PDF';
  const date = value => value ? `<time datetime="${value}">${new Date(`${value}-01T00:00Z`).toLocaleString(lang, {month:'short',year:'numeric',timeZone:'UTC'})}</time>` : cv.today;
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Louis Delarue | ${cv.title}</title>
<link rel="stylesheet" href="index.css"></head><body>
<nav><a href="index.html" lang="fr" ${english ? '' : 'aria-current="page"'}>FR</a>
<a href="en.html" lang="en" ${english ? 'aria-current="page"' : ''}>EN</a>
<button onclick="window.print()" title="${print}">${icon('printer')}${print}</button></nav>
<main><header><div><h1>Louis Delarue</h1><strong>${cv.title}</strong></div>
<div><span class="field">${icon('map-pin')}${cv.location}</span><span class="field">${icon('languages')}${cv.languages}</span>
<a class="field" href="https://louis.delarue.dev">${icon('globe')}louis.delarue.dev</a></div></header>
<address><a class="field" href="https://github.com/ldelarue"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.5-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.3-3.7 1.4a13 13 0 0 0-6 0C6.4 1.1 5.3 1.4 5.3 1.4a4.8 4.8 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.5 3.6c0 5.2 3.2 6.4 6.2 6.7a3 3 0 0 0-.9 2.3V21"/></svg>github.com/ldelarue</a>
<a class="field" href="https://www.linkedin.com/in/louis-delarue/"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 11v5m0-8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3"/></svg>linkedin.com/in/louis-delarue</a></address>
<p class="summary">${cv.summary}</p>
<div class="columns"><section><h2>${cv.experience}</h2>
${cv.jobs.map(job => `<article><h3>${job.company} · ${job.title}</h3>
<div class="period">${date(job.since)} – ${date(job.until)}</div>
<ul>${job.points.map(point => `<li>${emphasize(point)}</li>`).join('')}</ul></article>`).join('')}
</section><div class="details"><section><h2>${cv.expertise}</h2>
${cv.skills.map(([name, tools]) => `<p class="field">${icon(skillIcons[name])}<span><b>${name}${english ? '' : ' '}:</b> ${tools}</span></p>`).join('')}</section>
${cv.sections.map(([heading, ...paragraphs]) => `<section><h2>${heading}</h2>${paragraphs.map(body => `<p>${emphasize(body)}</p>`).join('')}</section>`).join('')}
${cv.interests.length ? `<section><h2>Centres d’intérêt</h2><div class="interests">
${cv.interests.map(([symbol, label]) => `<p class="field">${icon(symbol)}${label}</p>`).join('')}
</div></section>` : ''}
</div></div></main></body></html>`;
}