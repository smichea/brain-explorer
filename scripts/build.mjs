import { cp, mkdir, writeFile } from 'node:fs/promises';
import { domains, families, science, sources } from '../content/atlas.mjs';

const byId = new Map(domains.map(domain => [domain.id, domain]));
const members = family => domains.filter(domain => domain.family === family.id);
const count = domains.reduce((sum, domain) => sum + domain.topics.length, 0);
const lesson = domain => science + 'lesson/' + domain.bridge[1];
const context = 'Les familles regroupent les fonctions par question de recherche. Un même comportement peut mobiliser plusieurs domaines. Le développement, la plasticité et les différences individuelles se retrouvent dans toute la carte.';
const firstVisit = 'À la première visite, Science Explorer demande de créer un profil local. Ouvrez ensuite à nouveau le lien vers la leçon.';
const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (url, title) => `<a href="${esc(url)}">${esc(title)}</a>`;

if (byId.size !== domains.length || domains.some(d => !families.some(f => f.id === d.family))) {
  throw new Error('Identifiant de domaine dupliqué ou famille inconnue.');
}
for (const domain of domains) {
  if (!domain.topics.length || !domain.related.every(id => byId.has(id))) {
    throw new Error('Sous-domaines ou renvoi invalide dans ' + domain.id);
  }
}

function familyCard(family) {
  const nodes = members(family).map(d => `<li>
    <a href="#${d.id}" class="node"><span>${esc(d.title)}</span><span class="plus" aria-hidden="true">+</span></a>
    <ul class="leaves" hidden>${d.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  </li>`).join('');
  return `<section class="family" style="--accent:${family.color}" aria-labelledby="f-${family.id}">
    <h3 id="f-${family.id}">${esc(family.title)}</h3><ul class="branches">${nodes}</ul></section>`;
}

function entry(d) {
  const family = families.find(f => f.id === d.family);
  return `<article id="${d.id}" class="entry" style="--accent:${family.color}">
    <p class="kicker">${esc(family.title)}</p><h2 tabindex="-1">${esc(d.title)}</h2>
    <p class="lead">${esc(d.intro)}</p><h3>Sous-domaines</h3><ul class="topics">${d.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <h3>Question expérimentale</h3><p>${esc(d.question)}</p>
    <div class="bridge"><h3>Passerelle vers Science Explorer</h3>${link(lesson(d), d.bridge[0])}<p>${esc(d.bridge[2])}</p></div>
    <h3>Domaines connexes</h3><div class="related">${d.related.map(id => link('#' + id, byId.get(id).title)).join('')}</div>
  </article>`;
}

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brain Explorer · Atlas des fonctions cognitives</title>
<meta name="description" content="Explorer les domaines et sous-domaines de la cognition humaine et leurs liens avec les sciences quantitatives.">
<link rel="stylesheet" href="./assets/style.css"><script defer src="./assets/navigation.js"></script></head>
<body><a class="skip" href="#carte">Accéder à la carte</a>
<header><div class="wrap bar"><a class="brand" href="#accueil"><span class="mark" aria-hidden="true">◎</span> Brain Explorer</a>
<nav aria-label="Navigation principale"><a href="#carte">Carte</a><a href="#reperes">Repères</a><a href="${science}">Science Explorer</a></nav></div></header>
<main>
<section class="hero" id="accueil"><div class="wrap cover"><div class="intro">
<p class="kicker">Atlas de neurosciences cognitives</p><h1>Les fonctions<br><em>cognitives</em></h1>
<p class="deck">Comment passe-t-on d’un signal sensoriel à une décision, à un souvenir ou à un geste&nbsp;?</p>
<p class="counts">${families.length} familles <b>·</b> ${domains.length} domaines <b>·</b> ${count} sous-domaines</p></div>
<figure><img src="./assets/cerveau.jpg" alt="Dessin anatomique d’une coupe sagittale du cerveau humain" width="807" height="622"><figcaption>Coupe sagittale du cerveau humain</figcaption></figure>
</div></section>
<section id="carte" class="wrap map"><div class="mapbar"><div><h2>Carte des domaines</h2><p>Ouvrez un domaine pour explorer ses fonctions et ses liens.</p></div>
<label class="switch" hidden><input id="expand" type="checkbox"> Afficher les sous-domaines</label></div>
<div class="grid">${families.map(familyCard).join('')}</div></section>
<section id="fiches" class="wrap">${domains.map(entry).join('')}</section>
<section class="notes" id="reperes"><div class="wrap notegrid"><h2>Repères de lecture</h2><div>
<p>${context}</p><p>Cette organisation pédagogique s’appuie sur deux cadres de recherche. ${Object.entries(sources).map(([title,url]) => link(url,title)).join(' · ')}</p>
<p>Les questions supposent une formation de niveau master en mathématiques, physique ou chimie. Les passerelles donnent accès aux rappels scientifiques utiles à chaque problème. ${firstVisit}</p></div></div></section></main>
<footer class="wrap"><a href="https://github.com/smichea/brain-explorer">Code source</a> · <a href="./LICENSE.txt">Licence AGPL-3.0</a><br>Illustration anatomique de Pearson Scott Foresman, domaine public. ${link('https://commons.wikimedia.org/wiki/File:Brain_(PSF).jpg','Wikimedia Commons')}</footer>
<dialog aria-labelledby="sheet-title"><button type="button" class="close" aria-label="Fermer la fiche">×</button><div id="sheet"></div></dialog>
</body></html>`;

function markdownEntry(d) {
  return `<a id="${d.id}"></a>

### ${d.title}

${d.intro}

${d.topics.map(t => '- ' + t).join('\n')}

**Question expérimentale**

${d.question}

**Passerelle vers Science Explorer**

${d.bridge[2]} [${d.bridge[0]}](${lesson(d)})

**Domaines connexes**

${d.related.map(id => `[${byId.get(id).title}](#${id})`).join(' · ')}`;
}

const markdown = `# Carte des fonctions cognitives

${families.length} familles, ${domains.length} domaines et ${count} sous-domaines. ${context}

| Famille | Domaines |
| --- | --- |
${families.map(f => `| ${f.title} | ${members(f).map(d => `[${d.title}](#${d.id})`).join(' · ')} |`).join('\n')}

${families.map(f => '## ' + f.title + '\n\n' + members(f).map(markdownEntry).join('\n\n')).join('\n\n')}

## Repères

${firstVisit}

${Object.entries(sources).map(([title,url]) => `- [${title}](${url})`).join('\n')}
`;

await mkdir('dist', { recursive: true });
await cp('assets', 'dist/assets', { recursive: true });
await cp('LICENSE', 'dist/LICENSE.txt');
await writeFile('dist/index.html', html);
await writeFile('CARTE.md', markdown);
