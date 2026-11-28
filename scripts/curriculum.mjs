import { readFile } from 'node:fs/promises';
import { domains, families, science } from '../content/atlas.mjs';
import { parts, regionLessons } from '../content/anatomy.mjs';
import { master } from '../content/master.mjs';
import { missions, routes } from '../content/missions.mjs';

import { transmitters, mechanisms } from './transmitters.mjs';

const lessons = new Map();
for (const { id } of families) {
  const text = await readFile(new URL('../content/lessons/' + id + '.txt', import.meta.url), 'utf8');
  let group;
  for (const block of text.trim().split(/\n\s*\n/)) {
    const lines = block.split('\n');
    if (lines[0].startsWith('@')) {
      group = lines.shift().slice(1);
      if (lessons.has(group) || !domains.some(d => d.id === group && d.family === id)) throw Error('Invalid domain ' + group);
      lessons.set(group, []);
    }
    const [header, paragraph, practice, solution, good, other] = lines;
    const [key, result] = header.split(' ');
    if (lines.length !== 6 || !/^[a-z-]+$/.test(key) || !Number.isFinite(Number(result))) throw Error('Malformed lesson ' + key);
    const bilingual = line => {
      const pair = line.split(' // ');
      if (pair.length !== 2 || pair.some(s=>!s.trim())) throw Error('Incomplete translation: ' + key);
      return pair;
    };
    lessons.get(group).push({ id:key, domain:group, teaching:bilingual(paragraph), task:bilingual(practice),
      solution, answer:Number(result), correct:bilingual(good), distractor:bilingual(other) });
  }
}
const units = [...lessons.values()].flat().concat(missions,master,transmitters,mechanisms);
if (new Set(units.map(u=>u.id)).size !== units.length) throw Error('Duplicate learning unit');
for (const domain of domains) if (lessons.get(domain.id)?.length !== domain.topics.length) throw Error('Coverage: ' + domain.id);
for (const route of routes) if (route.steps.some(id=>!units.some(u=>u.id===id))) throw Error('Invalid route: ' + route.id);

export function curriculum(en, localized, esc) {
  const i = Number(en);
  const t = (fr,eng) => en ? eng : fr;
  const catalog = new Map();
  const domainLinks = new Map();
  const titles = new Map(localized.map(d=>[d.id,d.title]));
  const linkTo = id => `<a href="#unit-${id}">${esc(catalog.get(id).name)}</a>`;
  for (const d of localized) {
    lessons.get(d.id).forEach((u,n) => catalog.set(u.id, {...u, name:d.topics[n]}));
    domainLinks.set(d.id, lessons.get(d.id).map(u=>linkTo(u.id)));
  }
  for (const m of [...missions,...master,...transmitters,...mechanisms]) catalog.set(m.id, {...m,name:m.title[i]});
  const routeLinks = routes.map(r=>`<li><a href="#route-${r.id}">${esc(r.title[i])}</a><p>${esc(r.blurb[i])}</p></li>`).join('');
  function unit(u) {
    const related = new Set(u.related || []);
    for (const other of units) if (other.related?.includes(u.id)) related.add(other.id);
    const labs={stroop:'stroop',ebbinghaus:'recall',shepard:'rotation','mental-rotation':'rotation','cue-fusion':'fusion','reward-update':'reward'};
    const options = [
      ['supported',u.correct[i]], ['unsupported',u.distractor[i]]
    ];
    if ([...u.id].reduce((n,c)=>n+c.charCodeAt(0),0)%2) options.reverse();
    const anatomy = parts.flatMap(part => {
      const rank = regionLessons[part.id].indexOf(u.id);
      if (rank < 0) return [];
      const side = part.id === 'brainstem' ? '' : '-L';
      return [`<li><a href="#anatomy-${part.id}${side}">${esc(part.name[i])}</a> · ${esc(part.links[rank][i+1])}</li>`];
    });
    const bridge = localized.find(d => d.id === u.domain).bridge;
    const sibling = lessons.get(u.domain);
    const idx = sibling.findIndex(item=>item.id===u.id);
    const next = idx >= 0 ? sibling[idx+1] : null;
    return `<article id="unit-${u.id}" class="unit-entry" data-domain="${u.domain}" data-answer="${u.answer}">
      <p class="kicker">${u.year ? u.year + ' · ' + t('Enquête historique','Historical investigation') : esc(titles.get(u.domain))}</p><h2 tabindex="-1">${esc(u.name)}</h2>
      <p>${esc(u.teaching[i])}</p>${u.source ? `<p><a href="${u.source[1]}">${esc(u.source[0])}</a></p>` : ''}
      ${u.model ? `<figure class="molecule"><canvas tabindex="0" width="600" height="330" data-model="${esc(JSON.stringify(u.model))}" aria-label="${esc(u.name)} · ${t('structure moléculaire 3D','3D molecular structure')}"></canvas><figcaption>${t('Tournez la molécule par glissement ou avec les touches fléchées. Les symboles indiquent les éléments. Les hydrogènes sont omis. La conformation et la protonation peuvent changer en milieu biologique.', 'Drag or use the arrow keys to rotate. Symbols identify elements. Hydrogens are omitted. Conformation and protonation can change in a biological environment.')} <a href="https://pubchem.ncbi.nlm.nih.gov/compound/${u.model.cid}">PubChem CID ${u.model.cid}</a> · ${u.model.method==='diatomic' ? t('Géométrie diatomique','Diatomic geometry') : u.model.method ? t('Conformère calculé par RDKit','Conformer calculated with RDKit') : t('Conformère PubChem3D','PubChem3D conformer')}</figcaption></figure>
      <h3>${t('Cycle de vie','Life cycle')}</h3><p>${esc(u.cycle[i])}</p><h3>${t('Récepteurs et interactions','Receptors and interactions')}</h3><p>${esc(u.targets[i])}</p>` : ''}
      ${related.size ? `<h3>${t('Leçons associées','Related lessons')}</h3><ul data-related>${[...related].map(id=>`<li>${linkTo(id)}</li>`).join('')}</ul>` : ''}
      ${u.id==='m2-projet-indices' ? `<p><a download href="./assets/master/cue-integration.csv">${t('Données par essai (CSV)','Trial data (CSV)')}</a> · <a download href="./assets/master/reproduce.py">${t('Analyse de référence (Python)','Reference analysis (Python)')}</a></p><details><summary>${t('Rapport et soutenance','Report and oral defence')}</summary><ol><li>${t('Formulez les hypothèses, écrivez les deux modèles et justifiez la séparation par personne.','State the hypotheses, write both models and justify splitting by person.')}</li><li>${t('Présentez les pentes, les résidus par condition et les 24 gains individuels. Discutez la variabilité des effets.','Present slopes, residuals by condition and all 24 individual gains. Discuss effect variability.')}</li><li>${t('Déposez un script exécutable et une figure avec unités. Défendez en cinq minutes une expérience qui distinguerait pondération perceptive et biais de réponse.','Submit an executable script and a figure with units. Defend in five minutes an experiment separating perceptual weighting from response bias.')}</li></ol></details>` : ''}
      ${labs[u.id] ? `<div class="lab" data-lab="${labs[u.id]}"></div>` : ''}
      <h3>${t('Activité pratique','Practical activity')}</h3><p>${t('Données simulées.','Simulated data.')} ${esc(u.task[i])}</p>
      <form data-exercise="activity"><label>${t('Votre résultat','Your result')} <input inputmode="decimal" name="result" required autocomplete="off"></label>
      <button>${t('Vérifier','Check result')}</button><output></output><p class="correction" hidden>${esc(u.solution)}</p></form>
      <h3>Quiz</h3><form data-exercise="quiz"><fieldset><legend>${t('Quelle interprétation est justifiée ?','Which interpretation is justified?')}</legend>
      ${options.map(([key,s])=>`<label><input type="radio" name="choice" value="${key}" required> ${esc(s)}</label>`).join('')}</fieldset>
      <button>${t('Vérifier la réponse','Check answer')}</button><output></output><p class="correction" hidden>${esc(u.correct[i])}</p></form>
      ${anatomy.length ? `<h3>${t('Structures impliquées','Contributing structures')}</h3><ul>${anatomy.join('')}</ul>` : ''}
      <p>${t('Rappel dans Science Explorer','Background in Science Explorer')} · <a href="${science}lesson/${bridge[1]}">${esc(bridge[0])}</a></p>
      <p class="unit-links"><a href="#${u.domain}">${esc(titles.get(u.domain))}</a>${next ? ' · '+t('Ensuite','Next')+' · '+linkTo(next.id) : ''}</p>
      <p data-route-next></p></article>`;
  }
  const routeViews = routes.map(r=>`<article id="route-${r.id}" class="route-entry"><p class="kicker">${t('Parcours conseillé','Suggested learning path')}</p>
    <h2 tabindex="-1">${esc(r.title[i])}</h2><p>${esc(r.blurb[i])}</p>
    <ol>${r.steps.map(id=>`<li>${linkTo(id)} <span data-unit-state="unit-${id}"></span></li>`).join('')}</ol>
    <button data-follow="route-${r.id}">${t('Suivre ce parcours','Follow this path')}</button><p data-route-next></p></article>`).join('');
  const section = `<section id="programme" class="wrap programme"><h2>${t('Parcours et enquêtes','Learning paths and investigations')}</h2>
    <p>${t('Choisissez un itinéraire ou ouvrez une leçon depuis les sous-domaines de la carte.','Choose a route or open a lesson from the subdomains on the map.')}</p>
    <div class="learning-grid"><div><h3>${t('Parcours conseillés','Suggested paths')}</h3><ul>${routeLinks}</ul></div>
    <div><h3>${t('Enquêtes historiques','Historical investigations')}</h3><ul>${missions.map(m=>`<li>${m.year} · ${linkTo(m.id)}</li>`).join('')}</ul></div></div>
    <section id="neurotransmetteurs"><h3>${t('Neurotransmetteurs et neuromodulateurs','Neurotransmitters and neuromodulators')}</h3><p><a href="#route-neurochimie">${t('Suivre le parcours « De la synapse au récepteur »','Follow the path “From synapse to receptor”')}</a></p><div class="learning-grid"><div><h4>${t('Molécules et cycles de vie','Molecules and life cycles')}</h4><ul>${transmitters.map(m=>`<li>${linkTo(m.id)}</li>`).join('')}</ul></div><div><h4>${t('Récepteurs et molécules qui modifient le signal','Receptors and molecules that modify signalling')}</h4><ul>${mechanisms.map(m=>`<li>${linkTo(m.id)}</li>`).join('')}</ul></div></div>
    <p>${t('Références de neurochimie et de pharmacologie','Neurochemistry and pharmacology references')} · <a href="https://www.ncbi.nlm.nih.gov/books/NBK10795/">Neuroscience (Purves et al.)</a> · <a href="https://www.guidetopharmacology.org/">IUPHAR/BPS Guide to Pharmacology</a></p></section>
    <section id="master"><h3>${t('Séminaires de Master 2','Master’s year 2 seminars')}</h3><p>${t('Neurosciences cognitives et computationnelles · méthodes quantitatives','Cognitive and computational neuroscience · quantitative methods')}</p><div class="learning-grid">${routes.filter(r=>r.id.startsWith('master-')).map(r=>`<div><h4><a href="#route-${r.id}">${esc(r.title[i])}</a></h4><ol>${r.steps.map(id=>`<li>${linkTo(id)}</li>`).join('')}</ol></div>`).join('')}</div></section>
    <div hidden id="unit-library">${[...catalog.values()].map(unit).join('')}${routeViews}</div></section>`;
  return { domainLinks, section, catalog };
}
