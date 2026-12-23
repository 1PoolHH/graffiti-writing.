import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function sourceLine(name) {
  const start = html.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `missing function ${name}`);
  const end = html.indexOf('\n', start);
  assert.notEqual(end, -1, `function ${name} must remain on one source line`);
  return html.slice(start, end).trim();
}

const missionSource = sourceLine('missionInfo');
const collideSource = sourceLine('collide');
const spawnStart = html.indexOf('function spawnWave(');
const spawnEnd = html.indexOf('function missionInfo(', spawnStart);
assert.notEqual(spawnStart, -1, 'missing function spawnWave');
assert.notEqual(spawnEnd, -1, 'missing end of spawnWave');
const spawnSource = html.slice(spawnStart, spawnEnd).trim();
const finishSource = sourceLine('finish');

test('four mission types report the correct live counter', () => {
  const factory = new Function(
    'coins', 'dodges', 'bestCombo', 'bonusCoins', 'missionType', 'missionTarget',
    `${missionSource}; return missionInfo;`
  );
  assert.deepEqual(factory(8, 4, 3, 2, 0, 12)(), { name: 'RACCOGLI MONETE', value: 8, target: 12, done: false });
  assert.deepEqual(factory(8, 10, 3, 2, 1, 10)(), { name: 'SCHIVA OSTACOLI', value: 10, target: 10, done: true });
  assert.deepEqual(factory(8, 10, 5, 2, 2, 5)(), { name: 'RAGGIUNGI COMBO', value: 5, target: 5, done: true });
  assert.deepEqual(factory(8, 10, 5, 3, 3, 3)(), { name: 'TROVA MONETE VIOLA', value: 3, target: 3, done: true });
});

test('first collision removes one heart and starts invulnerability', () => {
  const run = new Function('playSfx', 'gameOver', 'o', `
    let invuln=0,lives=2,combo=4,shake=0,flash=0,score=300;
    ${collideSource}
    collide(o);
    return {invuln,lives,combo,shake,flash,score,hit:o.hit};
  `);
  assert.deepEqual(run(() => {}, () => {}, { hit: false }), {
    invuln: 1.35, lives: 1, combo: 0, shake: .45, flash: .8, score: 180, hit: true
  });
});

test('second collision ends the run; invulnerability blocks repeat hits', () => {
  let ended = false;
  const run = new Function('playSfx', 'gameOver', 'o', 'initialInvuln', 'initialLives', `
    let invuln=initialInvuln,lives=initialLives,combo=0,shake=0,flash=0,score=200;
    ${collideSource}
    collide(o);
    return {invuln,lives,hit:o.hit};
  `);
  assert.deepEqual(run(() => {}, () => { ended = true; }, { hit: false }, 1, 2), {
    invuln: 1, lives: 2, hit: false
  });
  assert.deepEqual(run(() => {}, () => { ended = true; }, { hit: false }, 0, 1), {
    invuln: 1.35, lives: 0, hit: true
  });
  assert.equal(ended, true);
});

test('coin wave leaves a clear collection lane and marks bonus coins', () => {
  const run = new Function('Math', 'entities', 'level', `
    ${spawnSource}
    spawnWave();
    return entities;
  `);
  const values = [0.3, 0.5, 0.2, 0.8, 0.01, 0.9, 0.9, 0.9, 0.9, 0.9];
  const fakeMath = { random: () => values.shift() ?? 0.9, floor: Math.floor };
  const entities = run(fakeMath, [], 1);
  assert.equal(entities.filter(x => x.type === 'coin').length, 5);
  assert.deepEqual([...new Set(entities.filter(x => x.type === 'coin').map(x => x.lane))], [1]);
  assert.equal(entities.filter(x => x.type !== 'coin').length, 2);
  assert.equal(entities.some(x => x.bonus === true), true);
});

test('repeated level unlock pays the displayed 100-coin duplicate reward', () => {
  const nodes = { 'wr-progressbar': { style: {} }, 'wr-next': {}, 'wr-menu': {} };
  let rendered = '';
  const saved = { coins: 50, totalDistance: 0, totalCoins: 0, bestCombo: 0, best: 0, records: [], unlocked: [0,1,2,3,4,5,6,7,8,9], level: 11 };
  const rewards = Array.from({ length: 10 }, (_, i) => ['*', `Reward ${i}`, `reward_${i}`]);
  const run = new Function(
    'cancelAnimationFrame', 'raf', 'missionInfo', 'missionReward', 'playSfx',
    'saved', 'coins', 'dist', 'bestCombo', 'level', 'rewards', 'save', '$', 'show', 'score', 'getRendered',
    `let running=true; function start(){} function menu(){}; ${finishSource}
     finish();
     return {saved,running,progress:$('wr-progressbar').style.width,html:getRendered()};`
  );
  const get = id => nodes[id];
  const show = html => { rendered = html; };
  const result = run(
    () => {}, 1, () => ({ done: false, name: 'MISSIONE', value: 0, target: 3 }),
    140, () => {}, saved, 10, 1200, 4, 11, rewards, () => {}, get, show, 500, () => rendered
  );
  assert.equal(result.saved.coins, 160);
  assert.equal(result.saved.level, 12);
  assert.equal(result.saved.totalCoins, 10);
  assert.equal(result.progress, '100%');
  assert.match(result.html, /RICOMPENSA GIÀ SBLOCCATA/);
  assert.match(result.html, /\+100 monete/);
});
