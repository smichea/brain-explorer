(() => {
  const $ = id => document.getElementById(id);
  const en = document.documentElement.lang === 'en';
  const t = (fr, eng) => en ? eng : fr;
  const entries = new Map([...document.querySelectorAll('#fiches .entry')].map(entry => [entry.id, {
    title: entry.querySelector('h2').textContent,
    question: entry.querySelector('.question').textContent,
    answer: entry.querySelector('.answer').textContent
  }]));
  const day = time => time.slice(0, 10);
  const today = () => day(new Date().toISOString());
  const intervals = [1, 3, 7, 14, 30, 60];
  const dateFormat = new Intl.DateTimeFormat(en ? 'en-GB' : 'fr-FR', {
    dateStyle: 'medium', timeZone: 'UTC'
  });
  const dateLabel = iso => dateFormat.format(new Date(iso));
  const defaultName = t('Mon profil', 'My profile');
  let current;
  let pending = Promise.resolve();

  function run(task) {
    pending = pending.then(task).catch(() => {
      $('message').textContent = t('Impossible de lire ou d’enregistrer le parcours dans ce navigateur. Vérifiez les autorisations de stockage puis rechargez la page.',
        'This browser could not read or save your path. Check its storage permissions and reload the page.');
    });
  }

  function reviewQueue() {
    const schedule = new Map(current.visits.map(v => [v.domain, { domain: v.domain, due: '', streak: 0 }]));
    for (const review of current.reviews) {
      const item = schedule.get(review.domain);
      item.streak = review.result === 'recalled' ? item.streak + 1 : 0;
      const days = intervals[Math.min(intervals.length - 1, Math.max(0, item.streak - 1))];
      const due = new Date(review.day);
      due.setUTCDate(due.getUTCDate() + days);
      item.due = day(due.toISOString());
    }
    return [...schedule.values()].sort((a,b) => a.due.localeCompare(b.due));
  }

  function anchor(href, text) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
  }

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  async function read(id) {
    const { profile, profiles } = await pathStorage.snapshot(id);
    current = profile;
    $('profiles').replaceChildren(...profiles.map(p => new Option(p.name || defaultName, p.id)));
    $('profiles').value = profile.id;
    try { sessionStorage.setItem('brain-explorer.profile', profile.id); } catch {}
    $('personal').hidden = false;
  }

  function render() {
    coursework.render(current);
    const visits = current.visits;
    const schedule = reviewQueue();
    const due = schedule.filter(item => item.due <= today());
    $('coverage').textContent = t(`${schedule.length} domaines consultés sur ${entries.size}.`,
      `${schedule.length} of ${entries.size} domains visited.`);
    const last = visits.at(-1);
    $('resume').replaceChildren(last
      ? anchor('#' + last.domain, t('Reprendre · ', 'Resume · ') + entries.get(last.domain).title)
      : anchor('#carte', t('Explorer la carte', 'Explore the map')));
    $('timeline').hidden = !last;
    const rows = visits.map(v => {
      const li = element('li', dateLabel(v.at) + ' · ');
      li.append(anchor('#' + v.domain, entries.get(v.domain).title));
      return li;
    });
    $('visits').replaceChildren(...rows);
    const practice = $('practice');
    practice.replaceChildren();
    $('schedule').textContent = due.length
      ? t(`À réviser aujourd’hui · ${due.length}`, `Due for review today · ${due.length}`)
      : last ? t('Prochain rappel · ', 'Next review · ') + dateLabel(schedule[0].due)
        : t('Ouvrez une fiche pour préparer votre première révision.', 'Open an entry to prepare your first review.');
    $('calendar').hidden = !last;
    $('dates').replaceChildren(...schedule.map(item => {
      const li = document.createElement('li');
      li.append(anchor('#review-' + item.domain, entries.get(item.domain).title), ' · ',
        item.due ? dateLabel(item.due) : t('première révision', 'first review'));
      return li;
    }));
    const id = location.hash.startsWith('#review-') ? location.hash.slice(8) : null;
    if (id && schedule.some(item => item.domain === id)) {
      const entry = entries.get(id);
      practice.append(element('h4', entry.title), element('p', entry.question));
      const reveal = document.createElement('details');
      reveal.append(element('summary', t('Afficher une piste de réponse', 'Reveal suggested reasoning')), element('p', entry.answer));
      const actions = document.createElement('div');
      actions.className = 'review-actions';
      for (const [result, label] of [['again', t('À retravailler', 'Needs practice')], ['recalled', t('Retrouvé de mémoire', 'Recalled from memory')]]) {
        const button = element('button', label);
        button.onclick = () => run(async () => {
          const when = today();
          current = await pathStorage.update(current.id, p => {
            if (p.reviews.some(r => r.day === when && r.domain === id)) return false;
            p.reviews.push({ domain: id, day: when, result });
            return true;
          });
          history.replaceState(null, '', '#parcours');
          $('message').textContent = t('Révision enregistrée · ', 'Review saved · ') + entry.title;
          render();
          $('practice').querySelector('a')?.focus();
        });
        actions.append(button);
      }
      if (due.some(item => item.domain === id)) {
        reveal.append(actions);
      } else {
        reveal.append(element('p', t('Entraînement libre. Le rappel prévu reste inscrit au calendrier.',
          'Extra practice. Your scheduled review stays on the calendar.')));
      }
      practice.append(reveal);
    } else if (due.length) {
      practice.append(anchor('#review-' + due[0].domain, t('Commencer une révision', 'Start a review')));
    }
  }

  async function visit(id) {
    const domain = document.getElementById(id)?.dataset.domain || id;
    if (entries.has(domain)) {
      const at = new Date().toISOString();
      current = await pathStorage.update(current.id, p => {
        const last = p.visits.at(-1);
        const unit = coursework.visit(p,id,at);
        if (last?.domain === domain && day(last.at) === day(at)) return Boolean(unit);
        p.visits.push({ domain, at });
        return true;
      });
    }
    render();
    if (location.hash.startsWith('#review-')) $('parcours').scrollIntoView();
  }

  function parseBackup(text) {
    const data = JSON.parse(text);
    if (data.format !== 'brain-explorer-path' || ![1,2].includes(data.version)) throw Error();
    const { name, visits, reviews } = data.profile;
    if (typeof name !== 'string' || name.length > 60 || !Array.isArray(visits) || !Array.isArray(reviews)) throw Error();
    const cleanVisits = visits.map(({domain,at}) => {
      if (!entries.has(domain) || typeof at !== 'string' || !/^\d{4}-\d\d-\d\dT/.test(at) || new Date(at).toISOString() !== at) throw Error();
      return { domain, at };
    }).sort((a,b) => a.at.localeCompare(b.at));
    const visited = new Set(cleanVisits.map(v => v.domain));
    const seen = new Set();
    const cleanReviews = reviews.map(({domain, day: d, result}) => {
      const key = domain + '/' + d;
      if (!visited.has(domain) || !['again','recalled'].includes(result) || !/^\d{4}-\d\d-\d\d$/.test(d) ||
          day(new Date(d).toISOString()) !== d || seen.has(key)) throw Error();
      seen.add(key);
      return { domain, day: d, result };
    }).sort((a,b) => a.day.localeCompare(b.day));
    return { name, visits: cleanVisits, reviews: cleanReviews, ...coursework.restore(data.profile) };
  }

  async function activate(id, fresh) {
    await pathStorage.select(id, fresh);
    await read(id);
    history.replaceState(null, '', '#parcours');
    render();
  }

  $('profiles').onchange = event => {
    const id = event.target.value;
    run(async () => { await activate(id); $('message').textContent = ''; });
  };
  $('create-profile').onsubmit = event => {
    event.preventDefault();
    const input = event.target.elements.name;
    const name = input.value.trim();
    if (!name) return;
    run(async () => {
      const id = crypto.randomUUID();
      await activate(id, { id, name, visits: [], reviews: [] });
      input.value = '';
      $('message').textContent = t('Profil créé.', 'Profile created.');
    });
  };
  $('export').onclick = () => run(async () => {
    await read(current.id);
    const { name, visits, reviews, units = {}, route = null } = current;
    const backup = { format: 'brain-explorer-path', version: 2, profile: { name, visits, reviews, units, route } };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
    const a = anchor(url, '');
    a.download = 'brain-explorer-' + today() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });
  $('import').onchange = event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    run(async () => {
      let imported;
      try {
        imported = parseBackup(await file.text());
      } catch {
        $('message').textContent = t('Sauvegarde Brain Explorer invalide. Le parcours actuel est conservé.', 'Invalid Brain Explorer backup. Your current path is intact.');
        return;
      }
      const id = crypto.randomUUID();
      const suffix = t(' (importé)', ' (imported)');
      imported.name = (imported.name || defaultName).slice(0, 60 - suffix.length) + suffix;
      await activate(id, { ...imported, id });
      $('message').textContent = t('Parcours restauré dans un nouveau profil.', 'Path restored in a new profile.');
    });
  };
  coursework.bind(edit => run(async () => {
    current = await pathStorage.update(current.id,p=>{ edit(p); return true; });
    render();
  }));
  const start = location.hash.slice(1);
  run(async () => {
    let tabProfile;
    try { tabProfile = sessionStorage.getItem('brain-explorer.profile'); } catch {}
    await read(tabProfile);
    await visit(start);
  });
  window.addEventListener('hashchange', event => {
    const id = new URL(event.newURL).hash.slice(1);
    run(() => visit(id));
  });
  window.addEventListener('focus', () => run(async () => {
    if (current) { await read(current.id); render(); }
  }));
})();
