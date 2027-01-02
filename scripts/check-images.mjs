import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const MAX_SIZE = 307200; // 300 KB
const REF_PATTERN = /!\[([^\]]*)\]\((\/img\/manual\/[^)\s]+)\)/g;
const HTML_IMG_MANUAL_PATTERN = /<img\b[^>]*\bsrc=["']\/img\/manual\//gi;

export function findImageRefs(markdownText) {
  const refs = [];
  for (const match of markdownText.matchAll(REF_PATTERN)) {
    refs.push({alt: match[1], path: match[2]});
  }
  return refs;
}

// Remove fenced code blocks so Markdown syntax examples do not count as refs.
export function stripCodeFences(markdownText) {
  return markdownText
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '')
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*$/m, '');
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function walk(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, out);
    else if (predicate(entry.name)) out.push(full);
  }
  return out;
}

function isWebpMagic(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const buf = Buffer.alloc(12);
    const bytes = fs.readSync(fd, buf, 0, 12, 0);
    if (bytes < 12) return false;
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  } finally {
    fs.closeSync(fd);
  }
}

export function checkRepo(root) {
  const docsDir = path.join(root, 'docs');
  const imagesRoot = path.join(root, 'static', 'img', 'manual');
  const imagesRootReal = fs.existsSync(imagesRoot) ? fs.realpathSync(imagesRoot) : imagesRoot;
  const problems = [];
  const referenced = new Set();

  const mdFiles = walk(docsDir, (name) => name.endsWith('.md')).map((file) => ({
    file,
    locale: null,
  }));
  const i18nRoot = path.join(root, 'i18n');
  if (fs.existsSync(i18nRoot)) {
    for (const locale of fs.readdirSync(i18nRoot, {withFileTypes: true})) {
      if (!locale.isDirectory()) continue;
      const localeDocs = path.join(
        i18nRoot,
        locale.name,
        'docusaurus-plugin-content-docs',
        'current'
      );
      for (const file of walk(localeDocs, (name) => name.endsWith('.md'))) {
        mdFiles.push({file, locale: locale.name});
      }
    }
  }

  for (const {file: mdFile, locale} of mdFiles) {
    const rel = path.relative(root, mdFile);
    const text = stripCodeFences(fs.readFileSync(mdFile, 'utf8'));

    for (const match of text.matchAll(HTML_IMG_MANUAL_PATTERN)) {
      problems.push(
        `${rel}:${lineOf(text, match.index)}: HTML <img> reference to /img/manual/ — use Markdown image syntax`
      );
    }

    for (const ref of findImageRefs(text)) {
      if (!ref.alt.trim()) {
        problems.push(`${rel}: image missing alt text: ${ref.path}`);
      }
      const relToManual = ref.path.replace(/^\/img\/manual\//, '');
      const normalizedRel = path.posix.normalize('/' + relToManual).slice(1);
      if (
        locale &&
        !normalizedRel.startsWith(`${locale}/`) &&
        !normalizedRel.startsWith('install/')
      ) {
        problems.push(
          `${rel}: translated page must use /img/manual/${locale}/… (or shared /img/manual/install/…): ${ref.path}`
        );
        continue;
      }
      const resolved = path.resolve(imagesRoot, relToManual);
      const inside = resolved === imagesRoot || resolved.startsWith(imagesRoot + path.sep);
      if (!inside) {
        problems.push(`${rel}: path traversal outside static/img/manual/: ${ref.path}`);
        continue;
      }
      referenced.add(resolved);
      if (path.extname(resolved) !== '.webp') {
        problems.push(`${rel}: image is not .webp: ${ref.path}`);
        continue;
      }
      if (!fs.existsSync(resolved)) {
        problems.push(`${rel}: image file missing: ${ref.path}`);
        continue;
      }
      const real = fs.realpathSync(resolved);
      if (real !== imagesRootReal && !real.startsWith(imagesRootReal + path.sep)) {
        problems.push(`${rel}: image symlink resolves outside static/img/manual/: ${ref.path}`);
        continue;
      }
      if (!isWebpMagic(resolved)) {
        problems.push(`${rel}: file is not a WebP image (bad magic bytes): ${ref.path}`);
        continue;
      }
      const size = fs.statSync(resolved).size;
      if (size > MAX_SIZE) {
        problems.push(`${rel}: image exceeds 300 KB (${size} bytes): ${ref.path}`);
      }
    }
  }

  const imageFiles = walk(imagesRoot, () => true);
  for (const file of imageFiles) {
    if (!referenced.has(file)) {
      problems.push(
        `${path.relative(root, file)}: orphan image — not referenced by any page`
      );
    }
  }

  return problems;
}

function parseArgs(argv) {
  const args = {root: process.cwd()};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--root') {
      if (!argv[i + 1]) {
        throw new Error('--root requires a directory argument');
      }
      args.root = path.resolve(argv[++i]);
    }
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let root;
  try {
    ({root} = parseArgs(process.argv.slice(2)));
  } catch (error) {
    console.error(`check-images: ${error.message}`);
    process.exit(2);
  }
  const problems = checkRepo(root);
  if (problems.length) {
    for (const problem of problems) console.log(problem);
    process.exit(1);
  }
  console.log('check-images: OK');
}
