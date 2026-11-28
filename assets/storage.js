// IndexedDB serialises concurrent read/write transactions on a profile.
const pathStorage = (() => {
  const ready = new Promise((resolve, reject) => {
    const request = indexedDB.open('brain-explorer.paths', 1);
    request.onupgradeneeded = () => {
      const profiles = request.result.createObjectStore('profiles', { keyPath: 'id' });
      const prefs = request.result.createObjectStore('settings');
      profiles.add({ id: 'default', name: '', visits: [], reviews: [] });
      prefs.put('default', 'active');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  async function transaction(stores, mode, work) {
    const db = await ready;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(stores, mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
      work(tx, value => { result = value; });
    });
  }

  function snapshot(profileId) {
    return transaction(['profiles','settings'], 'readonly', (tx, done) => {
      const all = tx.objectStore('profiles').getAll();
      const active = tx.objectStore('settings').get('active');
      active.onsuccess = () => {
        const profiles = all.result;
        done({ profiles, profile: profiles.find(p => p.id === profileId) || profiles.find(p => p.id === active.result) });
      };
    });
  }

  function select(id, newProfile) {
    return transaction(['profiles','settings'], 'readwrite', tx => {
      if (newProfile) tx.objectStore('profiles').add(newProfile);
      tx.objectStore('settings').put(id, 'active');
    });
  }

  function update(id, edit) {
    return transaction(['profiles'], 'readwrite', (tx, done) => {
      const store = tx.objectStore('profiles');
      const request = store.get(id);
      request.onsuccess = () => {
        const profile = request.result;
        if (edit(profile)) store.put(profile);
        done(profile);
      };
    });
  }

  return { snapshot, select, update };
})();
