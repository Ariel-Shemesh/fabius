import { test } from 'node:test';
import assert from 'node:assert/strict';
import { route } from '../src/route.mjs';
import { contractsFor } from '../src/skills.mjs';

const classify = task => route(task, {cfg: { keys: {}, provider: 'anthropic' }});

// Exercise the model-facing bytes too. Ownership alone does not prove delivery.
const cases = [
  ['Evaluate a skill with SkillEvaluator', 'fabius', 'skill-evaluation.md'],
  ['Summarize this paragraph', 'fabius-parcus', 'verification limit'],
  ['Check the Rattle proof', 'fabius-disciplina', 'proof-scope.md'],
  ['reverse-skill for authorized interoperability', 'fabius-disciplina', 'reverse-engineering.md'],
  ['Rive state machine', 'fabius-decor', 'interactive-media.md'],
  ['VoiceStudio dubbing', 'fabius-decor', 'interactive-media.md'],
  ['modern-web-guidance-src', 'fabius-decor', 'interactive-media.md'],
  ['Sync this Obsidian project record', 'fabius-archivum', 'unpublished'],
  ['founder-skill pricing', 'fabius-mercatus', 'founder-validation.md'],
  ['Cloudflare security-audit-skill', 'fabius-praesidium', 'review-evidence.md'],
  ['game loop', 'fabius-ludus', 'replay'],
  ['verify release provenance', 'fabius-catena', 'release asset'],
  ['awesome-selfhosted', 'fabius-machina', 'self-hosting.md'],
  ['evaluate a scientific hypothesis', 'fabius-scientia', 'missing observations'],
  ['model evaluation', 'fabius-doctrina', 'skill evaluation'],
  ['backtest this portfolio risk', 'fabius-fortuna', 'as-of'],
  ['model council', 'fabius-concilium', 'shared source'],
  ...['Freefall voice agent', 'DeskDive', 'Windows-MCP', 'open-skydive', 'trycua/cua', 'UI-TARS-desktop']
    .map(task => [task, 'fabius-cohors', 'desktop-control.md']),
];
for (const [task, owner, cue] of cases) {
  test(task + ' reaches ' + owner, () => {
    const r = classify(task);
    const c = contractsFor(r, {sealedOnly:true});
    assert.ok(r.layers.includes(owner), r.layers.join(','));
    assert.ok(c.included.includes(owner));
    assert.ok(c.text.includes(cue), cue);
    assert.equal(r.fireable, false);
  });
}
test('near neighbors stay separate, including Hebrew and ordinary homonyms', () => {
  for (const [task, owner] of [
    ['סוכן קולי', 'cohors'], ['שליטה במחשב', 'cohors'], ['דיבוב וידאו', 'decor'],
    ['בדיקת כדאיות למיזם', 'mercatus'], ['אירוח עצמי', 'machina'], ['הערכת מודל', 'doctrina'],
    ['voice agent', 'cohors'], ['UI-TARS-desktop', 'cohors'], ['screen agent', 'cohors'],
    ['game design', 'ludus'], ['experimental design', 'scientia'], ['voice design', 'decor'],
  ]) assert.deepEqual(classify(task).domains, ['fabius-' + owner], task);
  for (const task of ['a baby rattle', 'objects in freefall', 'a founder biography', 'voice of the author', 'drive home', 'קול של זמר'])
    assert.deepEqual(classify(task).domains, [], task);
  assert.deepEqual(classify('UI-TARS-desktop and UI layout').domains.sort(), ['fabius-cohors','fabius-decor']);
  assert.ok(classify('הערכת סקיל').layers.includes('fabius'));
});
test('audit signals suppress recall and survive a crowded contract budget', () => {
  for (const task of ['recall last time and review OWASP', 'תזכור ואז הקשח מערכת', 'remember the DNSSEC report']) {
    const r = classify(task);
    assert.equal(r.recallReason, 'fresh-eyes');
    assert.equal(r.axes.memory, false);
  }
  const r = classify('CSS, DeskDive, wiki, founder-skill, security audit, game, blockchain, n8n and stock market');
  const c = contractsFor(r,{sealedOnly:true});
  assert.equal(c.included[0], 'fabius-parcus');
  for (const name of ['fabius-praesidium','fabius-catena','fabius-fortuna']) assert.ok(c.included.includes(name), name);
  assert.ok(c.excluded.length > 0);
  assert.deepEqual([...c.included,...c.excluded].sort(), [...r.layers].sort());
  assert.equal(c.bytes, Buffer.byteLength(c.text));
  assert.ok(c.bytes <= 48000);
});
test('a separator counts against the exact byte budget', () => {
  const r = classify('game');
  const n = Buffer.byteLength(contractsFor(r).text);
  const c = contractsFor(r,{budget:n-1});
  assert.deepEqual(c.excluded,['fabius-ludus']);
  assert.equal(contractsFor(r,{budget:n}).bytes,n);
});
