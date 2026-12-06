import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { INFO_SECTIONS } from '../../src/features/info/info.data.js';

test('cada carta del popup de información tiene su imagen', () => {
  const keys = INFO_SECTIONS.flatMap((s) => s.items.map((i) => i.key));
  assert.ok(keys.length >= 17);
  keys.forEach((key) => {
    const file = new URL(`../../assets/cards/${key}.webp`, import.meta.url);
    assert.ok(existsSync(file), key);
  });
});
