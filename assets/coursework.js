// Units share the profile transaction and backup used by reading history and spaced review.
const coursework = (() => {
  const en = document.documentElement.lang === 'en';
  const t = (fr,eng) => en ? eng : fr;
  const library = document.getElementById('unit-library');
  const units = new Map([...library.querySelectorAll('.unit-entry')].map(el=>[el.id,el]));
  const routes = new Map([...library.querySelectorAll('.route-entry')].map(el=>[el.id,el]));
  const completed = state => state?.activity?.passed && state?.quiz?.passed;

  function visit(profile,id,at) {
    if (!units.has(id)) return;
    profile.units ??= {};
    profile.units[id] ??= {};
    profile.units[id].at = at;
    return units.get(id).dataset.domain;
  }

  function routeNext(id,states) {
    const route = routes.get(id);
    if (!route) return;
    return [...route.querySelectorAll('[data-unit-state]')].map(el=>el.dataset.unitState).find(id=>!completed(states[id]));
  }

  function link(id,label) {
    const a=document.createElement('a');
    a.href='#'+id;
    a.textContent=label+' · '+document.getElementById(id).querySelector('h2').textContent;
    return a;
  }

  function grade(id,type,value) {
    return type === 'activity' ? Math.abs(Number(units.get(id).dataset.answer)-value) < 0.0001 : value === 'supported';
  }

  function feedback(form,right) {
    form.querySelector('output').textContent = right ? t('Correct.','Correct.') : t('À reprendre.','Try again.');
    form.querySelector('.correction').hidden=false;
  }

  function render(profile) {
    const states=profile.units || {};
    const unitId=location.hash.slice(1);
    const sheet=document.getElementById('sheet');
    const state=states[unitId];
    for (const form of sheet.querySelectorAll('[data-exercise]')) {
      const type=form.dataset.exercise;
      const attempt=state?.[type];
      if (!attempt) continue;
      if (type==='activity') {
        if (!form.elements.result.value) form.elements.result.value=String(attempt.value);
      } else if (!form.elements.choice.value) form.elements.choice.value=attempt.value;
      feedback(form,grade(unitId,type,attempt.value));
    }
    const done=Object.values(states).filter(completed).length;
    const last=Object.keys(states).sort((a,b)=>states[b].at.localeCompare(states[a].at))[0];
    const summary=document.getElementById('study-summary');
    summary.replaceChildren();
    if (last) {
      const count=t(`Activités et quiz validés · ${done}/${units.size}. `,`Activity and quiz both passed · ${done}/${units.size}. `);
      summary.append(count,
        link(last,t('Dernière leçon ou enquête','Last lesson or investigation')));
    }
    const active=profile.route;
    const next=routeNext(active,states);
    const routeHome=document.getElementById('active-route');
    routeHome.replaceChildren();
    if (routes.has(active)) {
      routeHome.append(link(active,t('Parcours suivi','Current path')),document.createElement('br'));
      if (next) routeHome.append(link(next,t('Prochaine étape','Next step')));
      else routeHome.append(t('Toutes les étapes sont terminées.','All steps completed.'));
    }
    for (const el of sheet.querySelectorAll('[data-unit-state]')) {
      el.textContent=completed(states[el.dataset.unitState]) ? t(' · terminé',' · completed') : '';
    }
    const follow=sheet.querySelector('[data-follow]');
    if (follow) {
      follow.disabled=active===follow.dataset.follow;
      if (follow.disabled) follow.textContent=t('Parcours suivi','Following this path');
    }
    const routeHint=sheet.querySelector('[data-route-next]');
    if (routeHint) {
      routeHint.replaceChildren();
      if (next && (unitId===active || (next!==unitId && routes.get(active)?.querySelector(`[data-unit-state="${unitId}"]`)))) {
        routeHint.append(link(next,t('Prochaine étape du parcours','Next path step')));
      }
    }
  }

  function bind(save) {
    const sheet=document.getElementById('sheet');
    sheet.addEventListener('click',e=>{
      const button=e.target.closest('[data-follow]');
      if (button) save(p=>{p.route=button.dataset.follow;});
    });
    sheet.addEventListener('submit',e=>{
      const form=e.target.closest('[data-exercise]');
      if (!form) return;
      e.preventDefault();
      const id=location.hash.slice(1),type=form.dataset.exercise;
      let value;
      if (type==='activity') {
        const raw=form.elements.result.value.trim().replace(',','.');
        if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw))) {
          form.querySelector('output').textContent=t('Saisissez un nombre.','Enter a number.');
          return;
        }
        value=Number(raw);
      } else value=form.elements.choice.value;
      const right=grade(id,type,value);
      feedback(form,right);
      save(p=>{
        visit(p,id,new Date().toISOString());
        const previous=p.units[id][type];
        p.units[id][type]={value,passed:Boolean(previous?.passed || right)};
      });
    });
  }

  function restore(data) {
    const saved=data.units ?? {};
    if (typeof saved!=='object' || saved===null || Array.isArray(saved)) throw Error('Invalid unit records');
    const clean={};
    for (const [id,record] of Object.entries(saved)) {
      if (!units.has(id) || typeof record?.at!=='string' || new Date(record.at).toISOString()!==record.at) throw Error('Invalid unit');
      const item={at:record.at};
      for (const key of ['activity','quiz']) {
        if (!Object.hasOwn(record,key)) continue;
        const {value,passed}=record[key];
        const valid=key==='activity' ? Number.isFinite(value) : ['supported','unsupported'].includes(value);
        if (!valid || typeof passed!=='boolean') throw Error('Invalid response');
        item[key]={value,passed};
      }
      clean[id]=item;
    }
    if (data.route!=null && !routes.has(data.route)) throw Error('Invalid route');
    return {units:clean,route:data.route ?? null};
  }

  return {visit,render,bind,restore};
})();
