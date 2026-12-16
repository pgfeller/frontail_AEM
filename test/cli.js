'use strict';

const assert = require('assert');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

describe('CLI', () => {
  it('expands custom highlight preset paths', () => {
    const preset = '~/.frontail-nonexistent-highlight-preset.json';
    const result = spawnSync(process.execPath, [
      path.join(__dirname, '..', 'bin', 'frontail'),
      '--disable-usage-stats',
      '--port',
      '0',
      '--ui-highlight',
      '--ui-highlight-preset',
      preset,
      '-',
    ], { encoding: 'utf8' });

    assert.strictEqual(result.status, 1);
    assert.ok(
      result.stderr.includes(
        `Preset file ${path.join(os.homedir(), '.frontail-nonexistent-highlight-preset.json')} doesn't exists`
      ),
      result.stderr
    );
  });
});
