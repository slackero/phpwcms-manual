# Contributing to the phpwcms User Manual

This manual is written for editors and site operators. It describes what users
see and do in the phpwcms backend, in plain language. Technical reference
content lives in the `docs/` folder of the phpwcms source repository and does
not belong here.

## Authoring rules

### Page structure

- One page per task or per content part type.
- Sidebars are defined explicitly in `sidebars.ts`: add every new page to the
  matching category's `items` list there, otherwise the page stays reachable
  by URL only.
- Frontmatter has exactly three keys: `title`, `description`, `sidebar_position`.
- One `# H1` heading equal to the `title`.
- `##` for sections, `###` for sub-blocks. Do not go deeper on one page.
- Every cross-link is a relative path between real files, ending in `.md`.
  Broken links fail the CI build.

### Editorial style

Pages follow the pattern of established CMS manuals such as the TYPO3
documentation: a short orientation at the top, task-focused body, and a way
forward at the bottom.

- **Intro:** one or two sentences that say what the page is for and what the
  reader can do after reading it.
- **Tutorials and guides:** start with a short `## What you will do` list (or a
  one-line purpose), name prerequisites, use numbered steps, and end with
  `## What you learned` and `## Next steps`.
- **Task pages:** numbered steps in order of the backend workflow, screenshots
  after the key step, a `## Fields` table for forms, and a final
  `## Next steps` or `## See also` section with two to four relative links.
- **Concepts:** explain terms in plain language with examples and link to the
  pages that use them.
- **Admonitions:** use Docusaurus admonitions for side notes, recommendations
  and warnings. Keep each one short and put it next to what it applies to.

  ```markdown
  :::tip
  Press **Preview** to check the result in the frontend before you continue.
  :::

  :::warning
  Deactivating a level hides all its articles from visitors.
  :::
  ```

  Use `:::note`, `:::tip`, `:::info`, `:::warning` and `:::caution`. Do not
  nest admonitions and do not use them for essential steps. An optional title
  goes in square brackets on the opening line — `:::note[Title]` — with a blank
  line after it and before the closing `:::`. A plain `:::note Title` is not
  parsed and renders as text.
- **Tables:** use tables for fields, options, defaults and comparisons. Use
  lists for procedures.
- **Cross-links:** link to related pages inside the intro, inside the steps, or
  in the closing `Next steps` section. Never leave a page without a way
  forward.

### Tone

- Second person, present tense: "Click **Save**", not "The user clicks Save".
- Short imperative steps. One action per step.
- Use backend UI labels exactly as they appear in the interface.
- No technical internals: no source paths, no file names, no template tag
  tables, no configuration keys, no PHP or JavaScript code.
- No marketing adjectives, no humor.

### Facts

- Facts come from the `docs/` folder in the phpwcms source repository and are
  verified against the running backend UI (label text, field order).
- Never link to the phpwcms source repository `docs/` pages from manual pages.
  The manual is self-contained.
- Do not document behavior you cannot see in the backend or verify in the
  reference docs.

### Screenshots

- Every page that shows a backend form has at least one screenshot of that
  form.
- Path: `static/img/manual/<page-slug>/<NN>-<what>.webp`.
  `<page-slug>` is the page file name without the `NN-` prefix and `.md`
  extension. Example: `static/img/manual/create-article/03-select-content-part.webp`.
- Reference in Markdown: `![Alt text](/img/manual/<page-slug>/<file>.webp)`.
  Alt text is always non-empty and describes what the screenshot shows.
- `NN` orders images on the page.
- Format: WebP, target under 300 KB (hard limit 307200 bytes).
- Capture at viewport width 1440, device pixel ratio 2, browser zoom 100%,
  backend language English, light theme. Crop away irrelevant browser chrome.
- No real names, emails, passwords or other personal data in demo content.
- Mark optional step numbers only when the page text refers to them.

`npm run check:images` enforces alt text, path, WebP magic bytes, size and
orphan files. It runs in CI.

### Replacing a screenshot

No Markdown change is needed when the content stays the same:

1. On GitHub, open the image file under `static/img/manual/<page-slug>/` in the
   repository.
2. Use **Upload files** or the file replace action to upload the new image
   with the same file name.
3. Open a pull request. CI builds the pull request and fails on broken links,
   broken image references or invalid images.

### Pull request checklist

- Page follows the authoring rules above.
- New page is listed in `sidebars.ts` next to related pages.
- Screenshots are WebP, under 300 KB, show no personal data, and were replaced
  at the same path.
- `npm run build` passes locally.
- Sidebar position is sensible: the page sits next to related pages.

## Local development

```bash
npm install
npm run start
npm run test:scripts
npm run check:images
npm run build
```

## Translating the manual

English is the leading language of the manual and lives in `docs/`. All
translations under `i18n/<locale>/` are derived from the English pages. Never
change a translated page as the source of truth: change English first, then
update the translations.

Current locales: German (`de`), French (`fr`), Italian (`it`), Spanish (`es`),
Polish (`pl`) and Russian (`ru`). phpwcms (cmsGO) is widely used in Germany,
Austria and Switzerland; one standard German translation serves all
German-speaking readers. Do not add separate `de-at` or `de-ch` locales; the
backend ships those variants, the manual language is the standard written
form. New locales are added when a translator commits to maintain them.

### When a locale is enabled

A locale appears in the language selector and under its URL prefix
(`/de/...`) as soon as it is listed in `docusaurus.config.ts`. Do not enable a
locale with an empty translation: the site would advertise that language while
serving English fallback pages. Enable a locale only when it has an owner and
a first batch covering Getting started and Editor.

### Set up a locale

1. Add the locale to `i18n` in `docusaurus.config.ts`, keeping `en` as
   `defaultLocale`:

   ```ts
   i18n: {
     defaultLocale: 'en',
     locales: ['en', 'de'],
   },
   ```

2. Generate the interface strings:

   ```bash
   npm run write-translations -- --locale de
   ```

   This writes `i18n/de/code.json`, `i18n/de/docusaurus-theme-classic/navbar.json`,
   `i18n/de/docusaurus-theme-classic/footer.json` and
   `i18n/de/docusaurus-plugin-content-docs/current.json`.

3. Translate the interface strings. `current.json` holds the sidebar and
   category labels from `sidebars.ts`; theme JSON files hold navbar and footer
   items.

4. Translate pages by copying the English markdown file to the same relative
   path under `i18n/de/docusaurus-plugin-content-docs/current/`:

   ```text
   docs/editor/news/01-manage-news.md
     -> i18n/de/docusaurus-plugin-content-docs/current/editor/news/01-manage-news.md
   ```

   Translate front matter `title` and `description`, all prose, tables, alt
   text and admonitions. Keep `sidebar_position` and the file name unchanged.

5. Keep heading anchors stable: append an explicit id matching the English heading slug to every translated `##` and `###` heading, in MDX comment syntax because the site runs with `future.v4`:

   ```markdown
   ## Keywords and tags {/* #keywords-versus-tags */}
   ```

   Links like `02-upload-files.md#keywords-versus-tags` then resolve in every language.

6. Translate the Markdown copy only. Do not translate:

   - code blocks, commands, paths and file names
   - inline code such as configuration keys or template tags
   - backend UI labels written in bold that name a real button or field:
     use the localized backend label shown in the localized screenshot
     whenever the phpwcms backend language file provides one; keep product
     names, brands, code and setup-wizard labels (the setup wizard is
     English-only) unchanged
   - link targets and image paths (except the `/<locale>/` prefix described
     under Screenshots and languages)

7. Add the language to the local search configuration in
   `docusaurus.config.ts`:

   ```ts
   language: ['en', 'de'],
   ```

8. Check the result locally:

   ```bash
   npm run build
   npm run serve -- --locale de
   ```

   Open a translated and an untranslated page under `/de/...`. Untranslated
   pages fall back to English by design.

### Keeping a translation current

- Every change to an English page needs the same change in each translated
  copy. Update the translation in the same pull request when you can.
- One pull request per locale and topic keeps review simple.
- An untranslated new page falls back to English until someone translates it.
  That is expected; do not delete a translated page to hide the gap.

### Screenshots and languages

- English pages reference screenshots under `static/img/manual/<page-slug>/`
  and show the English backend UI.
- Translated pages reference localized screenshots under
  `static/img/manual/<locale>/<page-slug>/`. Recapture them with the backend
  set to the same language as the page, so that UI labels in the screenshot
  match the translated interface and the localized bold UI labels in the text.
- Shared `static/img/manual/install/` screenshots stay in English. The setup
  wizard is not localized, so translated pages reference the shared install
  images directly.
- Do not change shared screenshot files for one locale; they are referenced by
  the English version and by other locales. Replace only the matching
  `static/img/manual/<locale>/…` file.
- `npm run check:images` checks references in `docs/` and in every locale under
  `i18n/`, and fails on unlocalized references from translated pages.

### Translation pull request checklist

- Locale is listed in `docusaurus.config.ts` and has an owner.
- Interface JSON files are translated (no empty values left for visible
  strings).
- Markdown copies live under the matching `i18n/<locale>/docusaurus-plugin-content-docs/current/` path.
- Code, paths, links and image references follow the rules above; bold UI labels use the localized backend labels shown in the screenshots.
- `npm run build` passes and the `/de/` pages were checked in the browser.

## Fresh phpwcms install for screenshots

Screenshots are captured from a fresh phpwcms 2.x Docker install. Create it in
a separate directory outside your phpwcms working copy so its configuration
never leaks into development or deployment.

1. Clone the phpwcms source repository, branch `v2-dev`:

   ```bash
   git clone --branch v2-dev https://github.com/slackero/phpwcms.git phpwcms-docker
   cd phpwcms-docker
   ```

2. Start the stack:

   ```bash
   docker compose up -d
   ```

3. Open the setup wizard at `http://localhost:8080/setup/`.
   Database step: host `db`, port `3306`, database `phpwcms`, user `phpwcms`,
   password `phpwcmspassword`.
4. Complete the wizard, then sign in to the backend at
   `http://localhost:8080/`.
5. Set the backend to English and the light theme, viewport width 1440, zoom
   100%.
6. Create the demo content used by the manual before capturing screenshots.

The phpwcms Docker stack documentation is at
<https://github.com/slackero/phpwcms/blob/v2-dev/docs/installation/docker.md>.

### Demo content

Create at least:

- Structure levels: Home, About, News, Contact; one level "News" with two
  articles.
- Articles with sample text and one or two images from the built-in image
  library.
- No real names, email addresses or passwords. Use neutral values such as
  "Example Editor" and `editor@example.com`.

### Screenshot capture tips

- Capture only the area that matters; crop away unrelated browser chrome.
- Capture at device pixel ratio 2 for crisp images on high-density screens.
- Convert to WebP and keep files under 300 KB, for example:

  ```bash
  cwebp -q 80 screenshot.png -o 01-my-screenshot.webp
  ```

- Check each image before committing: no personal data, English UI labels,
  correct crop.
- Rebuild the fresh install (or reset it) when the UI changed and a screenshot
  no longer matches the current backend.

## What stays out of the manual

- Template tag and layout tag reference.
- Frontend script and PHP internals.
- Configuration file keys and source code.
- Installation and server administration details beyond the operator-level
  steps.
