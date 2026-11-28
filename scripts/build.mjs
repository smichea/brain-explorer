import { cp, mkdir, writeFile } from 'node:fs/promises';
import { domains as french, families as groups, science, sources } from '../content/atlas.mjs';
import * as english from '../content/atlas.en.mjs';
import { build as bundle } from 'esbuild';
import { curriculum } from './curriculum.mjs';
import { anatomyView } from './anatomy-view.mjs';
import { readings } from '../content/anatomy.mjs';
import { answers } from '../content/recall.mjs';

const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (url, title) => `<a href="${esc(url)}">${esc(title)}</a>`;
const lesson = domain => science + 'lesson/' + domain.bridge[1];

await mkdir('dist', { recursive: true });
await cp('assets', 'dist/assets', { recursive: true });
await bundle({ entryPoints: ['viewer/brain.js'], bundle: true, minify: true, format: 'iife',
  loader: { '.glb': 'binary' }, outfile: 'dist/assets/brain.js', legalComments: 'eof' });
await cp('node_modules/three/LICENSE', 'dist/assets/THREE-LICENSE.txt');
await cp('LICENSE', 'dist/LICENSE.txt');
for (const lang of ['fr', 'en']) await build(lang);

async function build(lang) {
  const en = lang === 'en';
  const t = (fr, eng) => en ? eng : fr;
  const families = groups.map(f => ({ ...f, title: t(f.title, english.families[f.id]) }));
  const domains = french.map(d => {
    const tr = english.domains[d.id];
    if (!tr || tr.topics.length !== d.topics.length || !answers[d.id]?.every(Boolean) || answers[d.id].length !== 2) {
      throw new Error('Incomplete translation or recall answer: ' + d.id);
    }
    return en ? { ...d, ...tr, bridge: [tr.bridge[0], d.bridge[1], tr.bridge[1]] } : d;
  });
  const course = curriculum(en, domains, esc);
  const byId = new Map(domains.map(d => [d.id, d]));
  const members = f => domains.filter(d => d.family === f.id);
  const count = domains.reduce((sum, d) => sum + d.topics.length, 0);
  for (const d of domains) {
    if (byId.size !== domains.length || !families.some(f => f.id === d.family) ||
        !d.topics.length || !d.related.every(id => byId.has(id))) throw new Error('Invalid domain: ' + d.id);
  }
  const context = t('Les familles regroupent les fonctions par question de recherche. Un même comportement peut mobiliser plusieurs domaines. Le développement, la plasticité et les différences individuelles se retrouvent dans toute la carte.',
    'Families group functions by research question. A single behaviour can draw on several domains. Development, plasticity and individual differences cut across the map.');
  const firstVisit = t('À la première visite, Science Explorer demande de créer un profil local. Ouvrez ensuite à nouveau le lien vers la leçon.',
    'On your first visit, Science Explorer asks you to create a local profile. Then open the lesson link again.');
  const refs = Object.entries(sources).map(([name,url]) => [en && name !== 'Cognitive Atlas' ? 'NIMH RDoC Matrix' : name,url]);
  const sub = t('Sous-domaines', 'Subdomains');
  const question = t('Question expérimentale', 'Experimental question');
  const bridge = t('Passerelle vers Science Explorer', 'Science Explorer connection');
  const related = t('Domaines connexes', 'Related domains');
  const journey = t('Mon parcours', 'My learning path');
  const languageLink = `<a class="language" lang="${t('en','fr')}" hreflang="${t('en','fr')}" href="${t('en.html','index.html?lang=fr')}">${t('English','Français')}</a>`;

  function familyCard(f) {
    const nodes = members(f).map(d => `<li><a href="#${d.id}" class="node"><span>${esc(d.title)}</span><span class="plus" aria-hidden="true">+</span></a>
      <ul class="leaves" hidden>${course.domainLinks.get(d.id).map(a => `<li>${a}</li>`).join('')}</ul></li>`).join('');
    return `<section class="family" style="--accent:${f.color}" aria-labelledby="f-${f.id}">
      <h3 id="f-${f.id}">${esc(f.title)}</h3><ul class="branches">${nodes}</ul></section>`;
  }

  function entry(d) {
    const family = families.find(f => f.id === d.family);
    return `<article id="${d.id}" class="entry" style="--accent:${family.color}">
      <p class="kicker">${esc(family.title)}</p><h2 tabindex="-1">${esc(d.title)}</h2>
      <p class="lead">${esc(d.intro)}</p>${readings[d.id] ? `<h3>${esc(readings[d.id][0][Number(en)])}</h3><p>${esc(readings[d.id][1][Number(en)])}</p>` : ''}<h3>${sub}</h3><ul class="topics">${course.domainLinks.get(d.id).map(a => `<li>${a}</li>`).join('')}</ul>
      <h3>${question}</h3><p class="question">${esc(d.question)}</p>
      <details><summary>${t('Piste de réponse','Suggested reasoning')}</summary><p class="answer">${esc(answers[d.id][Number(en)])}</p></details>
      <div class="bridge"><h3>${bridge}</h3>${link(lesson(d), d.bridge[0])}<p>${esc(d.bridge[2])}</p></div>
      <h3>${related}</h3><div class="related">${d.related.map(id => link('#' + id, byId.get(id).title)).join('')}</div>
    </article>`;
  }

  const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brain Explorer · ${t('Atlas des fonctions cognitives','Atlas of cognitive functions')}</title>
<meta name="description" content="${t('Explorer les fonctions cognitives et leurs liens avec les sciences quantitatives.','Explore human cognition and its connections to the quantitative sciences.')}">
<script src="./assets/language.js"></script><link rel="stylesheet" href="./assets/style.css">
<script defer src="./assets/molecule.js"></script><script defer src="./assets/navigation.js"></script><script defer src="./assets/storage.js"></script><script defer src="./assets/coursework.js"></script><script defer src="./assets/labs.js"></script><script defer src="./assets/journey.js"></script></head>
<body><a class="skip" href="#carte">${t('Accéder à la carte','Skip to map')}</a>
<header><div class="wrap bar"><a class="brand" href="#accueil"><span class="mark" aria-hidden="true">◎</span> Brain Explorer</a>
<nav aria-label="${t('Navigation principale','Main navigation')}"><a href="#carte">${t('Carte','Map')}</a><a href="#neurotransmetteurs">${t('Neurotransmetteurs','Neurotransmitters')}</a><a href="#programme">${t('Programme','Curriculum')}</a><a href="#cerveau-3d">${t('Cerveau 3D','3D brain')}</a><a href="#parcours">${journey}</a><a href="#reperes">${t('Repères','About')}</a><a href="${science}">Science Explorer</a>${languageLink}</nav></div></header>
<main><section class="hero" id="accueil"><div class="wrap cover"><div class="intro">
<p class="kicker">${t('Atlas de neurosciences cognitives','Cognitive neuroscience atlas')}</p><h1>${t('Les fonctions<br><em>cognitives</em>','Cognitive<br><em>functions</em>')}</h1>
<p class="deck">${t('Comment passe-t-on d’un signal sensoriel à une décision, à un souvenir ou à un geste&nbsp;?', 'How do we get from a sensory signal to a decision, a memory or a movement?')}</p>
<p class="counts">${families.length} ${t('familles','families')} <b>·</b> ${domains.length} ${t('domaines','domains')} <b>·</b> ${count} ${t('sous-domaines','subdomains')}</p></div>
<figure><img src="./assets/cerveau.jpg" alt="${t('Dessin anatomique d’une coupe sagittale du cerveau humain','Anatomical drawing of a sagittal section of the human brain')}" width="807" height="622"><figcaption>${t('Coupe sagittale du cerveau humain','Sagittal section of the human brain')}</figcaption></figure></div></section>
<section id="carte" class="wrap map"><div class="mapbar"><div><h2>${t('Carte des domaines','Domain map')}</h2><p>${t('Ouvrez un domaine pour explorer ses fonctions et ses liens.','Open a domain to explore its functions and connections.')}</p></div>
<label class="switch" hidden><input id="expand" type="checkbox"> ${t('Afficher les sous-domaines','Show subdomains')}</label></div>
<div class="grid">${families.map(familyCard).join('')}</div></section>
${anatomyView(en, domains, course.catalog)}
${course.section}
<section id="fiches" class="wrap">${domains.map(entry).join('')}</section>
<section id="parcours" class="wrap journey"><h2>${journey}</h2>
<p>${t('Votre profil conserve les fiches consultées et les révisions dans ce navigateur. Exportez-le pour changer d’appareil.','Your profile keeps your reading history and reviews in this browser. Export it to move to another device.')}</p>
<noscript>${t('Activez JavaScript pour enregistrer votre parcours.','Enable JavaScript to save your learning path.')}</noscript>
<p id="message" role="status"></p><div id="personal" hidden>
<div class="profile-bar"><label>${t('Profil','Profile')} <select id="profiles"></select></label>
<details><summary>${t('Gérer les profils et sauvegardes','Manage profiles and backups')}</summary><div class="profile-tools">
<form id="create-profile"><label>${t('Nom du nouveau profil','New profile name')} <input name="name" required maxlength="60"></label> <button>${t('Créer','Create')}</button></form>
<button id="export">${t('Exporter ce profil','Export this profile')}</button><label>${t('Importer dans un nouveau profil','Import into a new profile')} <input id="import" type="file" accept=".json,application/json"></label>
</div></details></div>
<div class="learning-grid"><div><h3>${t('Historique de lecture','Reading history')}</h3><p id="coverage"></p><p id="resume"></p><p id="study-summary"></p><p id="active-route"></p>
<details id="timeline"><summary>${t('Voir les visites dans l’ordre','View visits in order')}</summary><ol id="visits"></ol></details></div>
<div><h3>${t('Révision espacée','Spaced review')}</h3><p id="schedule"></p><div id="practice" aria-live="polite"></div>
<details id="calendar" hidden><summary>${t('Calendrier par domaine','Review calendar by domain')}</summary><ul id="dates"></ul></details></div></div></div></section>
<section class="notes" id="reperes"><div class="wrap notegrid"><h2>${t('Repères de lecture','About the atlas')}</h2><div><p>${context}</p>
<p>${t('Cette organisation pédagogique s’appuie sur deux cadres de recherche.','Two research frameworks inform this organisation.')} ${refs.map(([title,url]) => link(url,title)).join(' · ')}</p>
<p>${t('Les questions supposent une formation de niveau master en mathématiques, physique ou chimie. Les passerelles donnent accès aux rappels scientifiques utiles à chaque problème.','The questions assume a master’s-level background in mathematics, physics or chemistry. Each connection points to the scientific background for the problem.')} ${firstVisit}</p></div></div></section></main>
<footer class="wrap">${link('https://github.com/smichea/brain-explorer',t('Code source','Source code'))} · ${link('./LICENSE.txt',t('Licence AGPL-3.0','AGPL-3.0 licence'))}<br>${t('Illustration anatomique de Pearson Scott Foresman, domaine public.','Anatomical illustration by Pearson Scott Foresman, public domain.')} ${link('https://commons.wikimedia.org/wiki/File:Brain_(PSF).jpg','Wikimedia Commons')}</footer>
<dialog aria-labelledby="sheet-title"><button type="button" class="close" aria-label="${t('Fermer la fiche','Close entry')}">×</button><div id="sheet"></div><div class="sheet-links"><a href="#parcours">${journey}</a>${languageLink}</div></dialog></body></html>`;

  const mapName = t('CARTE.md', 'MAP.md');
  const markdown = `# ${t('Carte des fonctions cognitives','Map of cognitive functions')}

[${t('English','Français')}](${t('MAP.md','CARTE.md')})

${families.length} ${t('familles','families')}, ${domains.length} ${t('domaines et','domains and')} ${count} ${t('sous-domaines','subdomains')}. ${context}

| ${t('Famille','Family')} | ${t('Domaines','Domains')} |
| --- | --- |
${families.map(f => `| ${f.title} | ${members(f).map(d => `[${d.title}](#${d.id})`).join(' · ')} |`).join('\n')}

${families.map(f => '## ' + f.title + '\n\n' + members(f).map(d =>
`<a id="${d.id}"></a>

### ${d.title}

${d.intro}

${d.topics.map(x => '- ' + x).join('\n')}

**${question}**

${d.question}

**${bridge}**

${d.bridge[2]} [${d.bridge[0]}](${lesson(d)})

**${related}**

${d.related.map(id => `[${byId.get(id).title}](#${id})`).join(' · ')}`).join('\n\n')).join('\n\n')}

## ${t('Repères','References')}

${firstVisit}

${refs.map(([title,url]) => `- [${title}](${url})`).join('\n')}
`;
  await writeFile('dist/' + t('index.html','en.html'), html);
  await writeFile(mapName, markdown);
}
