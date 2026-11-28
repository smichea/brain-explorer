import { readFile } from 'node:fs/promises';

async function readUnits(filename, molecular) {
  const text = await readFile(new URL('../content/' + filename, import.meta.url), 'utf8');
  return Promise.all(text.trim().split(/\n\s*\n/).map(async block => {
    const lines = block.split('\n');
    const [id, domain, ...related] = lines.shift().split(' ');
    const [number, solution] = lines.pop().split(' | ');
    const pairs = lines.map(line => line.split(' // '));
    if (!solution || !Number.isFinite(Number(number)) || pairs.length !== (molecular ? 7 : 5)
      || pairs.some(pair => pair.length !== 2 || pair.some(value => !value.trim()))) {
      throw Error('Invalid neurochemistry unit ' + id);
    }
    const [title, teaching] = pairs;
    const [correct, distractor, task] = pairs.slice(-3);
    const unit = { id, domain, related, title, teaching, correct, distractor, task, answer:Number(number), solution };
    if (molecular) {
      const model = JSON.parse(await readFile(new URL('../model/molecules/' + id + '.json', import.meta.url), 'utf8'));
      Object.assign(unit, { cycle:pairs[2], targets:pairs[3], model });
    }
    return unit;
  }));
}

export const transmitters = await readUnits('transmitters.txt', true);
export const mechanisms = await readUnits('receptors.txt', false);
