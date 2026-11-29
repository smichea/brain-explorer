import { parts, readings, regionLessons } from '../content/anatomy.mjs';

export function anatomyView(en, domains, catalog) {
  const i = Number(en);
  const t = (fr, eng) => en ? eng : fr;
  const groups = parts.map(part => {
    const sides = part.id === 'brainstem' ? [''] : ['L','R'];
    return sides.map(side => {
      const id = part.id + (side ? '-' + side : '');
      const sideName = side === 'L' ? t('côté gauche','left') : t('côté droit','right');
      const name = part.name[i] + (side ? ' · ' + sideName : '');
      const links = part.links.map(([domain,fr,eng], rank) => {
        const lesson = catalog.get(regionLessons[part.id][rank]);
        if (lesson?.domain !== domain) throw Error('Invalid anatomical lesson: ' + part.id);
        if (!domains.some(d => d.id === domain) || !readings[domain]) throw new Error('Missing anatomical lesson: ' + domain);
        return `<li><a href="#unit-${lesson.id}">${lesson.name}</a><p>${t(fr,eng)}</p></li>`;
      }).join('');
      return {
        row: `<div class="part-row" style="--part:${part.color}"><input type="checkbox" checked id="show-${id}" data-mesh="${id}" data-color="${part.color}" aria-label="${t('Afficher','Show')} · ${name}"><a href="#anatomy-${id}">${name}</a></div>`,
        entry: `<article class="part-entry" id="anatomy-${id}"><p class="kicker">${t('Anatomie 3D','3D anatomy')}</p><h2 tabindex="-1">${name}</h2><p class="lead">${part.description[i]}</p><h3>${t('Leçons associées','Related lessons')}</h3><p>${t('Le lien fonctionnel le plus direct est présenté en premier.','The most direct functional link is listed first.')}</p><ol>${links}</ol></article>`
      };
    });
  }).flat();
  return `<section id="cerveau-3d" class="wrap anatomy">
    <h2>${t('Le cerveau en 3D','The brain in 3D')}</h2>
    <p>${t('Faites glisser pour tourner. Survolez un point sans bouger pour passer à la structure suivante en profondeur toutes les cinq secondes. Un clic gauche ouvre sa fiche. Un clic droit la masque.',
    'Drag to rotate. Hover over one point to cycle through structures from front to back every five seconds. Left-click to open its lessons. Right-click to hide it.')}</p>
    <div class="brain-workspace"><div class="brain-stage"><canvas id="brain-canvas" aria-label="${t('Modèle anatomique interactif','Interactive anatomical model')}"></canvas>
    <output id="brain-label" hidden></output><p id="brain-status" role="status">${t('Chargement du modèle…','Loading model…')}</p>
    <div class="brain-tools"><button id="zoom-in" aria-label="${t('Agrandir','Zoom in')}">+</button><button id="zoom-out" aria-label="${t('Réduire','Zoom out')}">−</button><button id="brain-reset">${t('Vue initiale','Reset view')}</button></div></div>
    <div class="brain-parts"><h3>${t('Structures visibles','Visible structures')}</h3><div class="visibility"><button id="show-all">${t('Tout afficher','Show all')}</button><button id="hide-all">${t('Tout masquer','Hide all')}</button></div><div class="part-list">${groups.map(p=>p.row).join('')}</div></div></div>
    <p class="credits">Brain for Blender · Anderson M. Winkler · <a href="https://brainder.org/research/brain-for-blender/">${t('IRM et maillages originaux','Original MRI and meshes')}</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · ${t('Surfaces regroupées, simplifiées et colorées.','Surfaces grouped, simplified and coloured.')} <a href="https://www.brainfacts.org/brain-anatomy-and-function/anatomy/2022/major-brain-landmarks-110822">${t('Repères anatomiques · Society for Neuroscience','Anatomical landmarks · Society for Neuroscience')}</a></p>
    <div id="part-entries" hidden>${groups.map(p=>p.entry).join('')}</div></section>`;
}
