import { test, expect } from '@playwright/test';

test('stationary picking follows visible depth, wraps and opens the current mesh', async ({page}) => {
  await page.goto('/en.html#cerveau-3d');
  await expect(page.locator('#brain-status')).toBeHidden();
  const canvas = page.locator('#brain-canvas');
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  await page.clock.install();
  await page.mouse.move(box.x + box.width * 0.50, box.y + box.height * 0.43);
  const label = page.locator('#brain-label');
  await expect(label).toHaveText(/ · 1\/[2-9]/);
  const first = await label.textContent();
  const depth = Number(first.split('/').at(-1));
  for (let i = 1; i <= depth; ++i) {
    await page.clock.fastForward(5000);
    await expect(label).toContainText(` · ${i % depth + 1}/${depth}`);
  }
  await expect(label).toHaveText(first);
  await page.clock.fastForward(5000);
  const selected = (await label.textContent()).split(' · ').slice(0,-1).join(' · ');
  const selectedInput = page.getByRole('checkbox', {name:'Show · '+selected,exact:true});
  await page.mouse.down({button:'right'}); await page.mouse.up({button:'right'});
  await expect(selectedInput).not.toBeChecked();
  await expect(page.locator('dialog')).not.toBeVisible();
  await expect(label).toContainText(first.split(' · ').slice(0,-1).join(' · '));
  await selectedInput.check();
  await canvas.scrollIntoViewIfNeeded();
  const restored = await canvas.boundingBox();
  await page.mouse.move(restored.x + restored.width * 0.50, restored.y + restored.height * 0.43);
  await page.clock.fastForward(5000);
  await expect(label).toContainText(selected);
  await page.mouse.down(); await page.mouse.up();
  await expect(page.locator('#sheet-title')).toHaveText(selected);
  await page.locator('dialog ol a').first().click();
  await expect(page.locator('dialog [data-exercise="activity"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('#hide-all').click();
  await expect(page.locator('#brain-status')).toHaveText('All structures are hidden.');
  await page.locator('[data-mesh="hippocampus-L"]').check();
  await expect(page.locator('[data-mesh]:checked')).toHaveCount(1);
});

test('a graded learning path resumes across language, reload and profile transfer', async ({page}) => {
  await page.goto('/?lang=fr#route-signaux');
  await page.locator('dialog [data-follow]').click();
  await page.locator('dialog [data-route-next] a').click();
  const activity=page.locator('#sheet [data-exercise="activity"]');
  await activity.locator('input').fill('0,5');
  await activity.locator('button').click();
  await expect(activity.locator('output')).toHaveText('Correct.');
  const quiz=page.locator('#sheet [data-exercise="quiz"]');
  await quiz.locator('[value=unsupported]').check(); await quiz.locator('button').click();
  await expect(quiz.locator('output')).toHaveText('À reprendre.');
  await quiz.locator('[value=supported]').check(); await quiz.locator('button').click();
  await expect(page.locator('dialog [data-route-next] a')).toHaveAttribute('href','#unit-cue-fusion');
  await page.locator('dialog a.language').click();
  await page.reload();
  await expect(quiz.locator('[value=supported]')).toBeChecked();
  await expect(activity.locator('input')).toHaveValue('0.5');
  await page.locator('dialog a[href="#parcours"]').click();
  await page.locator('.profile-bar summary').click();
  const downloading=page.waitForEvent('download');
  await page.locator('#export').click();
  const backup=await (await downloading).path();
  await page.locator('#import').setInputFiles({ name:'old.json', mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({format:'brain-explorer-path',version:1,profile:{name:'Old',visits:[],reviews:[]}})) });
  await expect(page.locator('#study-summary')).toBeEmpty();
  await page.locator('#import').setInputFiles(backup);
  await expect(page.locator('#study-summary')).toContainText('1/148');
  await expect(page.locator('#active-route a').last()).toHaveAttribute('href','#unit-cue-fusion');
});

test('both catalogues cover every subdomain and every lesson link resolves', async ({page}) => {
  for (const path of ['/?lang=fr','/en.html']) {
    await page.goto(path);
    await expect(page.locator('.leaves a')).toHaveCount(84);
    await expect(page.locator('#unit-library .unit-entry')).toHaveCount(148);
    await expect(page.locator('#unit-library .route-entry')).toHaveCount(10);
    const seminarLinks = await page.locator('#master a[href^="#unit-m2-"]').evaluateAll(nodes => nodes.map(node => node.hash).sort());
    const pathwayLinks = await page.locator('[id^="route-master-"] ol a').evaluateAll(nodes => nodes.map(node => node.hash).sort());
    expect(seminarLinks).toHaveLength(26);
    expect(pathwayLinks).toEqual(seminarLinks);
    const failures=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')]
      .map(a=>a.hash.slice(1)).filter(id=>!document.getElementById(id)));
    expect(failures).toEqual([]);
  }
});

test('molecular lessons rotate and link back from receptor and physiology lessons in both languages', async ({page}) => {
  test.setTimeout(90000);
  for (const [path,cycle] of [['/?lang=fr','Cycle de vie'],['/en.html','Life cycle']]) {
    await page.goto(path+'#neurotransmetteurs');
    const ids = await page.locator('#neurotransmetteurs ul').first().locator('a').evaluateAll(nodes=>nodes.map(a=>a.hash));
    expect(ids).toHaveLength(19);
    for (const hash of ids) {
      await page.evaluate(hash=>{location.hash=hash;},hash);
      await expect(page.locator('dialog h2')).toHaveText(await page.locator(hash+' h2').textContent());
      const canvas=page.locator('dialog canvas[data-model]');
      await expect(page.locator('dialog h3').filter({hasText:cycle})).toBeVisible();
      await expect(canvas).toBeVisible();
      const pixels=()=>canvas.evaluate(el=>el.toDataURL());
      const before=await pixels();
      await canvas.press('ArrowRight');
      expect(await pixels()).not.toBe(before);
      const related = await page.locator('dialog [data-related] a').evaluateAll(nodes=>nodes.map(a=>a.hash));
      expect(related.some(id=>id.startsWith('#unit-m2-'))).toBeTruthy();
      expect(related.some(id=>['#unit-canaux','#unit-cyclase','#unit-proteines-g'].includes(id))).toBeTruthy();
      for (const target of related) {
        await expect(page.locator(target+' [data-related] a[href="'+hash+'"]')).toHaveCount(1);
      }
    }
    await page.evaluate(()=>{location.hash='#unit-d-serine';});
    await page.locator('dialog [data-related] a[href="#unit-coactivation"]').click();
    await expect(page.locator('dialog h2')).toContainText('NMDA');
    await page.locator('dialog [data-related] a[href="#unit-glutamate"]').click();
    await expect(page.locator('dialog h2')).toHaveText('L-glutamate');
    const molecule = page.locator('dialog canvas');
    await molecule.scrollIntoViewIfNeeded();
    const {x,y,width,height} = await molecule.boundingBox();
    const before = await molecule.evaluate(el=>el.toDataURL());
    await page.mouse.move(x+width/2,y+height/2);
    await page.mouse.down();
    await page.mouse.move(x+width/2+25,y+height/2+20);
    await page.mouse.up();
    expect(await molecule.evaluate(el=>el.toDataURL())).not.toBe(before);
    const activity = page.locator('dialog [data-exercise="activity"]');
    await activity.locator('input').fill('-120');
    await activity.locator('button').click();
    await expect(activity.locator('output')).toHaveText('Correct.');
  }
});
