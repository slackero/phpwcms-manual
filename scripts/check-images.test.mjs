import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const scriptPath = fileURLToPath(new URL('./check-images.mjs', import.meta.url));

const WEBP_HEADER = Buffer.concat([
  Buffer.from('RIFF'),
  Buffer.from([0x24, 0x00, 0x00, 0x00]),
  Buffer.from('WEBP'),
  Buffer.from([0x56, 0x50, 0x38, 0x20]),
]);

function makeRepo({docs = {}, images = {}, i18n = {}} = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-images-'));
  fs.mkdirSync(path.join(root, 'docs'), {recursive: true});
  fs.mkdirSync(path.join(root, 'static', 'img', 'manual'), {recursive: true});
  for (const [rel, content] of Object.entries(docs)) {
    const p = path.join(root, 'docs', rel);
    fs.mkdirSync(path.dirname(p), {recursive: true});
    fs.writeFileSync(p, content);
  }
  for (const [rel, content] of Object.entries(i18n)) {
    const p = path.join(
      root,
      'i18n',
      rel.split('/')[0],
      'docusaurus-plugin-content-docs',
      'current',
      rel.split('/').slice(1).join('/')
    );
    fs.mkdirSync(path.dirname(p), {recursive: true});
    fs.writeFileSync(p, content);
  }
  for (const [rel, buf] of Object.entries(images)) {
    const p = path.join(root, 'static', 'img', 'manual', rel);
    fs.mkdirSync(path.dirname(p), {recursive: true});
    fs.writeFileSync(p, buf);
  }
  return root;
}

function runCli(root) {
  return spawnSync(process.execPath, [scriptPath, '--root', root], {
    encoding: 'utf8',
  });
}

test('parses refs with alt', async () => {
  const {findImageRefs} = await import('./check-images.mjs');
  const refs = findImageRefs(
    'Text\n\n![Article list](/img/manual/articles/01-list.webp)\n'
  );
  assert.deepEqual(refs, [
    {alt: 'Article list', path: '/img/manual/articles/01-list.webp'},
  ]);
});

test('passes on valid page + webp (CLI)', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': WEBP_HEADER},
  });
  const res = runCli(root);
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test('fails on missing file', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /missing/i);
});

test('fails on empty alt', () => {
  const root = makeRepo({
    docs: {'guide.md': '![](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': WEBP_HEADER},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /alt/i);
});

test('fails on non-webp extension referenced', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.png)\n'},
    images: {'guide/01-shot.png': Buffer.from('not a webp')},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /webp/i);
});

test('fails on .webp file whose content is not WebP magic bytes', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': Buffer.from('not a webp')},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /magic|webp/i);
});

test('fails on file over 300 KB', () => {
  const big = Buffer.concat([WEBP_HEADER, Buffer.alloc(307200)]);
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': big},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /size|KB/i);
});

test('fails on .. traversal ref', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/../x.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /traversal|outside/i);
});

test('fails on HTML img tag in markdown', () => {
  const root = makeRepo({
    docs: {
      'guide.md': '<img src="/img/manual/guide/01-shot.webp" alt="Shot">\n',
    },
    images: {'guide/01-shot.webp': WEBP_HEADER},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /html|<img/i);
});

test('fails on orphan file in static/img/manual', () => {
  const root = makeRepo({
    docs: {'guide.md': 'No images here.\n'},
    images: {'guide/01-shot.webp': WEBP_HEADER},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /orphan|unreferenced/i);
});

test('ignores image syntax inside fenced code blocks', () => {
  const root = makeRepo({
    docs: {
      'guide.md': [
        'Example:',
        '',
        '```markdown',
        '![Shot](/img/manual/guide/01-shot.webp)',
        '```',
        '',
      ].join('\n'),
    },
  });
  const res = runCli(root);
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test('fails on symlink escaping static/img/manual', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/real.webp': WEBP_HEADER},
  });
  const outside = path.join(root, 'outside.webp');
  fs.writeFileSync(outside, WEBP_HEADER);
  const link = path.join(root, 'static', 'img', 'manual', 'guide', '01-shot.webp');
  fs.symlinkSync(outside, link);
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /symlink|outside/i);
});

test('fails on multi-line HTML img tag in markdown', () => {
  const root = makeRepo({
    docs: {
      'guide.md': '<img\n  src="/img/manual/guide/01-shot.webp"\n  alt="Shot">\n',
    },
    images: {'guide/01-shot.webp': WEBP_HEADER},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /html|<img/i);
});

test('fails with usage error when --root has no value', () => {
  const res = spawnSync(process.execPath, [scriptPath, '--root'], {encoding: 'utf8'});
  assert.equal(res.status, 2);
  assert.match(res.stderr, /--root requires/i);
});

test('passes on localized image reference in i18n docs', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {
      'guide/01-shot.webp': WEBP_HEADER,
      'de/guide/01-shot.webp': WEBP_HEADER,
    },
    i18n: {'de/guide.md': '![Aufnahme](/img/manual/de/guide/01-shot.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test('passes on shared install image reference in i18n docs', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/install/01-shot.webp)\n'},
    images: {'install/01-shot.webp': WEBP_HEADER},
    i18n: {'de/guide.md': '![Aufnahme](/img/manual/install/01-shot.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test('fails when translated page references unlocalized image', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': WEBP_HEADER},
    i18n: {'de/guide.md': '![Aufnahme](/img/manual/guide/01-shot.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /translated page must use/i);
});

test('fails when localized image file is missing', () => {
  const root = makeRepo({
    docs: {'guide.md': '![Shot](/img/manual/guide/01-shot.webp)\n'},
    images: {'guide/01-shot.webp': WEBP_HEADER},
    i18n: {'de/guide.md': '![Aufnahme](/img/manual/de/guide/01-shot.webp)\n'},
  });
  const res = runCli(root);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /missing/i);
});
