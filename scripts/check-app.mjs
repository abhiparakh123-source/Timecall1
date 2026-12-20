import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');
const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
assert.deepEqual([...new Set(duplicates)], [], 'HTML must not contain duplicate IDs');

const moduleStart = html.indexOf('<script type="module">');
const moduleEnd = html.indexOf('</script>', moduleStart);
assert.ok(moduleStart >= 0 && moduleEnd > moduleStart, 'Expected a complete module script');

assert.match(html, /<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">/, 'Mobile viewport must use device width and initial scale');
assert.ok(html.includes('Android / narrow-screen layout guard'), 'Android narrow-screen layout guard is missing');
assert.ok(html.includes('-webkit-text-size-adjust:100%'), 'Browser text autosizing must be normalized');
const moduleSource = html.slice(moduleStart + '<script type="module">'.length, moduleEnd);
const syntax = spawnSync(process.execPath, ['--check', '--input-type=module'], {
  input: moduleSource, encoding: 'utf8'
});
assert.equal(syntax.status, 0, 'Module JavaScript syntax check failed: ' + syntax.stderr);
const required = [
  ['camera capture', 'navigator.mediaDevices.getUserMedia'],
  ['screen-capture API path', 'navigator.mediaDevices.getDisplayMedia'],
  ['screen-share start handler', 'async function startShare'],
  ['screen-share stop handler', 'async function stopShare'],
  ['screen-share sender replacement', 'replaceTrack(t)'],
  ['PeerJS room creation', 'new Peer('],
  ['peer video call', 'peer.call('],
  ['whiteboard stroke batching', 'function wbFlush'],
  ['whiteboard presets', 'function wbPreset'],
  ['call timer', 'function startTimer'],
  ['unlimited call option', 'noLimit'],
  ['recording support', 'MediaRecorder'],
  ['chat message handling', 'function onData'],
  ['call cleanup', 'function endCall']
];
for (const [label, needle] of required) {
  assert.ok(html.includes(needle), 'Missing feature code: ' + label);
}
const tools = ['wbMode','wbGrid','wbAxes','wbText','wbFormula','wbRuler','wbTri','wbSquare','wbParabola','wbSine','wbCircle','wbNumber','wbVector','wbMatrix','wbFraction','wbProtractor'];
for (const id of tools) assert.ok(html.includes('id="' + id + '"'), 'Missing whiteboard control: ' + id);

console.log('PASS: HTML IDs are unique');
console.log('PASS: module JavaScript parses');
console.log('PASS: core call, media, screen-share, timer, recording, chat and whiteboard code is present');
console.log('PASS: ' + tools.length + ' whiteboard controls are present');
console.log('NOTE: These are static checks; live network, permissions and device behaviour require real-device testing.');
