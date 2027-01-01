---
title: Editor tips
description: "Practical recipes for everyday editing: deep links to content parts, pagination, file center images and files, forms, search and multilingual content."
sidebar_position: 1
---

# Editor tips

Small recipes that make everyday content work faster: linking straight to a paragraph, splitting long articles into pages, using file center images without retyping URLs and avoiding the usual pitfalls with forms, search and languages.

## Jump to a content part

Every content part can carry an anchor. Links to a specific paragraph then work from other pages too.

1. Open the article and edit the content part.
2. Tick **Anchor** in the content part settings and save.
3. The content part now renders an anchor element with the id `cpid<ID>`, for example `cpid123`. The content part list shows the matching anchor target in its tooltip.

Link to it with the alias of the page followed by the anchor:

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
Anchor names are lowercase (`cpid123`, not `CPID123`). Hover the anchor link to check the exact ID.
:::

## Paginate content parts

Long articles can split their content parts across pages.

1. Open the article settings and tick **Paginate content parts**.
2. Add the pagination tags to your article summary template (the active template set fallback, a custom summary template or a paginate variant). A minimal version:

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

The outer `[CP_PAGINATE]…[/CP_PAGINATE]` section removes the whole navigation when the article is not paginated.

The full tag list including the title menu `[CP_PAGINATE_MENU]` is on [Content part pagination](../integrator/replacement-tags/06-cp-paginate.md).

## Group content parts as tabs

The [Tabs content part](../editor/content-parts/35-tabs.md) renders several content parts as a tabbed block. The template sets ship matching variants:

- `bootstrap-5:pills.tmpl` on the Bootstrap sets
- `accordion.tmpl` on Tailwind, UIkit, Bulma, Pico, Plain and Legacy

Select the variant in the content part's template field. For FAQs the same choice exists with `cards.tmpl` and `accordion.tmpl`.

## Place file center images and files in text

Images and downloads from the file center can be embedded in text fields and content part templates by ID. No URL typing, and replacing the file in the file center keeps the link working.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

The ID is the file ID shown in the file center. Text between the tags becomes the title or link label. The older `[imgx …]` tags are not part of phpwcms 2.x.

## Resize any file center image by URL

The image service `img/cmsimage.php` renders a resized, cropped or grayscale version of any public file center image on request:

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

The segments are width x height x crop x quality, plus the optional `GS` for grayscale. Only files released for the public are served. With friendly URLs the path can also be written as `/im/100x100x1x90/123.jpg`.

:::note
Administrators can limit allowed sizes with `cmsimage_settings`. If an image size returns no image, ask which sizes are allowed. See [Administrator tips](administrator-tips.md#image-maintenance).
:::

## Create a real start page

The start page is the **Home** level of the structure tree. Its alias, template and articles are edited there.

- Put the start article into the Home level, or let Home redirect to another level.
- Do not edit `include/config/conf.indexpage.inc.php`. It mirrors the start page settings and the backend rewrites it on every save.
- A level can redirect to another level in its settings; the redirect is applied to every visitor.

## Search returns nothing

The [Search content part](../editor/content-parts/20-search.md) only searches the levels selected as **Start level**.

- No start level selected means no results.
- On a multilingual site, give each language tree its own search page and select that tree's root as start level.
- Searching from a page that does not contain a Search content part fails; link the search form to the page that hosts it.

## Forms that redirect and mails with a useful subject

The [Form content part](../editor/content-parts/25-form.md) handles the common cases without code:

- **On success** and **On error** can show a text, HTML or redirect to an URL.
- Spam protection is a field type: **Captcha code**, **Captcha image**, **Math spam protect** or reCAPTCHA. Use one protection field per form.
- Form tracking records sender, time and duration for anti-bot checks; disable it per form when you do not use it.

For a mail subject built from the page title, add a hidden field whose value is `[%GLOBAL_FORM_SUBJECT%]` and activate the shipped sample script `email_subject.php` described on [Frontend script recipes](frontend-scripts.md).

## Multilingual content

- Give each language its own structure tree or use the language field on levels and articles, then link translations in the language tab. See [Languages](../editor/languages/01-languages.md).
- Template texts switch with `[LANG:de]…[/LANG:de]` blocks. Repeated labels such as button texts become `@@Edit@@` tokens and are translated in **Design → Template Translations**.
- Visitors choose the frontend language with `?lang=de` on any URL or through a language switch menu.

## What you learned

- How anchors create deep links to content parts.
- How to paginate an article and pick template variants for tabs and FAQs.
- How to reference file center images and files by ID and resize them by URL.
- Where the start page and search settings live and how forms and languages are handled.

## Next steps

- [Administrator tips](administrator-tips.md)
- [Integrator tips](integrator-tips.md)
- [Content parts](../editor/content-parts/index.md)
