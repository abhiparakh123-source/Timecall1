import fs from 'node:fs';
import assert from 'node:assert/strict';

const path = 'android/app/src/main/AndroidManifest.xml';
const manifest = fs.readFileSync(path, 'utf8');
assert.match(manifest, /<manifest[\s\S]*?<application\b/, 'Android manifest structure is unexpected');

const permissions = [
  'android.permission.CAMERA',
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];

let updated = manifest;
for (const permission of permissions) {
  if (!updated.includes('android:name="' + permission + '"')) {
    updated = updated.replace(
      /(<application\b)/,
      '    <uses-permission android:name="' + permission + '" />\n    $1'
    );
  }
}

fs.writeFileSync(path, updated);
for (const permission of permissions) {
  assert.ok(updated.includes('android:name="' + permission + '"'), 'Missing Android permission: ' + permission);
}
assert.equal((updated.match(/<uses-permission\b/g) || []).length >= permissions.length, true);
console.log('Android camera and microphone manifest permissions are configured.');
