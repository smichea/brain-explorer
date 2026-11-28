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
  await expect(page.locator('#study-summary')).toContainText('1/114');
  await expect(page.locator('#active-route a').last()).toHaveAttribute('href','#unit-cue-fusion');
});

test('both catalogues cover every subdomain and every lesson link resolves', async ({page}) => {
  for (const path of ['/?lang=fr','/en.html']) {
    await page.goto(path);
    await expect(page.locator('.leaves a')).toHaveCount(84);
    await expect(page.locator('#unit-library .unit-entry')).toHaveCount(114);
    await expect(page.locator('#unit-library .route-entry')).toHaveCount(9);
    const seminarLinks = await page.locator('#master a[href^="#unit-m2-"]').evaluateAll(nodes => nodes.map(node => node.hash).sort());
    const pathwayLinks = await page.locator('[id^="route-master-"] ol a').evaluateAll(nodes => nodes.map(node => node.hash).sort());
    expect(seminarLinks).toHaveLength(26);
    expect(pathwayLinks).toEqual(seminarLinks);
    const failures=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')]
      .map(a=>a.hash.slice(1)).filter(id=>!document.getElementById(id)));
    expect(failures).toEqual([]);
  }
});
