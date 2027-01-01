---
title: Template sets
description: Choose a built-in template set, assign it to a layout template and manage the CSS and JavaScript assets it provides.
sidebar_position: 3
---

# Template sets

A template set packages fallback templates, template defaults and framework assets for one CSS framework. Each layout template selects one template set.

Template sets are how phpwcms 2.x ships ready-to-use frontends. A set contains complete fallback templates for every content part, the framework's CSS and JavaScript files with their licenses, and optional page layout presets. On a fresh installation the setup wizard creates the layout templates from the presets of the selected sets, so a new site renders styled pages without editing any template. Your own templates always win over set files, which keeps customizations separate from shipped files and safe across updates.

![Template set selector in the template editor](/img/manual/template-sets/01-template-sets.webp)

## Built-in template sets

| Set | Bundled framework | Notes |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Default set with complete fallback templates |
| **Bootstrap 6** | Bootstrap 6.0 alpha, Bootstrap Icons | Preview set while Bootstrap 6 remains alpha |
| **Tailwind CSS** | Tailwind CSS 4 | Precompiled utility styles |
| **UIkit** | UIkit 3, icons | UIkit templates with `uk-*` classes |
| **Bulma** | Bulma 1.0 | Bulma column, card and form templates |
| **Pico CSS** | Pico CSS 2 | Semantic templates styled by Pico |
| **Plain** | none | Framework-free semantic templates |
| **Legacy** | none | Original fallback templates for existing layouts |

The default set is Bootstrap 5. The legacy set has no framework assets and is not offered in the setup wizard.

## Shipped layout templates

On a fresh installation, the setup wizard creates layout templates from the page layout presets of each modern set. With the default set you get these entries in **Design** → **Templates**:

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

The **Full width** template renders content only. **Left sidebar** adds a left sidebar with `{LEFT}`. **Right sidebar** adds a right sidebar with `{RIGHT}`.

## Assign a template set

1. Open **Design** → **Templates**.
2. Click a layout template to edit it.
3. Select the set in the **Template set** field.
4. Save the template.

The selected set applies to the whole layout template, including explicit content part templates and print or PDF output. The set also controls the template defaults and fallback templates used by all pages of the template.

Existing layout templates without a stored set resolve to `legacy`.

## Template assets and libraries

Every set lives in its own directory under `template/sets/<slug>/`:

| Directory | Content |
| --- | --- |
| `tmpl/` | Fallback templates for content parts and features |
| `custom/` | Set overlay with selectable content part variants and settings |
| `css/` | Set-specific CSS |
| `js/` | Set-specific JavaScript |
| `img/` | Set-specific images |
| `vendor/` | Bundled framework files and licenses |
| `module/` | Module template overrides |

The set manifest lists the CSS and JS assets that phpwcms emits into the page head. Set assets load before the template CSS from the **CSS file** field of the layout template. The `css/`, `js/`, `img/` and `vendor/` directories are public. The `tmpl/`, `custom/`, `module/` directories and the PHP manifest files are blocked from direct web access.

Templates reference set-local files with `{SET}`. It resolves to the path of the active set under `template/sets/<slug>/`. The placeholder is empty for the `legacy` set.

Sets are self-contained. They do not load files from `template/lib/` or from a CDN.

## Content part variants from sets

Each set provides selectable content part variants. The content part template selector lists them with the set prefix, for example `bootstrap-5:gallery-cards.tmpl`.

| Content part | Variants | Sets |
| --- | --- | --- |
| Images | `gallery-cards.tmpl`, `gallery-grid.tmpl` | All sets |
| Images special | `gallery-cards.tmpl` | All sets |
| File list | `cards.tmpl`, `singleline.tmpl` | All sets |
| FAQ | `cards.tmpl`, `accordion.tmpl` | All sets |
| Tabs | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Tabs | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Selecting a variant stores the set-qualified template name in the content part.

## Site template directory

The `template/lib/` directory holds libraries for template markup outside the sets:

| Library | Purpose |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | Bootstrap CSS and bundle JS for legacy layouts |
| `jquery/` | jQuery versions and plugins |
| `glightbox/` | Lightbox for image galleries |
| `cookieconsent2/`, `cookieconsent3/` | Cookie consent scripts and themes |
| `splide/` | Slider |
| `simplegmaps/` | Google Maps wrapper |
| `video-js/` | Video player |
| `swfobject/` | Legacy Flash content |

Do not reference `template/lib/` from a set. For a modern layout, use the assets provided by the set.

## Switch the template set

1. Open **Design** → **Templates**.
2. Open the layout template.
3. Select the new set in **Template set**.
4. Save the template.
5. Check the frontend output for duplicate framework links in the **HTML head** field.

When your layout template still includes Bootstrap or Bootstrap Icons manually in the **HTML head** field, remove those links after you select the Bootstrap 5 set. Otherwise the page includes the assets twice.

## Related projects

The bundled frameworks and libraries are open source projects. Their files ship under `template/sets/<slug>/vendor/` together with their license files.

| Set or library | Project |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 and Bootstrap 6 preview |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — lightbox for galleries |
| **jQuery** | [jquery.com](https://jquery.com/) — used by `template/lib/jquery/` and plugins |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — consent banner |
| **Splide** | [splidejs.com](https://splidejs.com/) — slider library |
| **Video.js** | [videojs.com](https://videojs.com/) — video player |
| **SimpleGmaps** | [github.com/simplegmaps/simplegmaps](https://github.com/simplegmaps/simplegmaps) — Google Maps wrapper |

The complete list with licenses lives on the backend **About** page and in the phpwcms repository README. See also [Directory structure](../../getting-started/08-directory-structure.md) for the folder layout of `template/sets/` and `template/lib/`.

## Related pages

- [Template system](01-template-system.md)
- [Template editor](../template-editor/01-template-editor.md)
- [Directory structure](../../getting-started/08-directory-structure.md)
- [Integrator tips](../../tips/integrator-tips.md)
