---
title: Languages
description: Set the language of structure levels and articles, write multi-language content and translate text with language blocks and translation tokens.
sidebar_position: 1
---

# Languages

A phpwcms website can serve content in several languages. You assign a language to structure levels and articles, write language-specific content with language blocks, and translate repeated text with translation tokens.

![Language setting in the structure level form](/img/manual/languages/01-language-setting.webp)

## Language of structure levels and articles

1. Open a structure level or an article for editing.
2. Find the **Language** field. It appears when the site enables more than one language.
3. Select the language of the level or article.
4. Link the entry to its counterpart in the default language with the picker: choose a level or an article of the default language.
5. On an article, the sibling translations of the linked entry are listed as links below the field.

The index page is always in the default language and has no language setting.

## Frontend language

The active frontend language is determined in this order:

1. The URL parameter `?lang=xx` switches the visitor to that language and stores the choice in the session and in a cookie.
2. The language of the structure level, when content language handling is enabled.
3. The stored session choice.
4. The stored cookie choice.
5. The language that the browser sends in its `Accept-Language` header.
6. The default language of the site.

A language that is not in the list of allowed languages falls back to the default language. The two-letter form matches a full form: for example, `en-gb` matches `en`.

## Redirect visitors to their language

Two shipped init scripts redirect visitors to a language home page: `lang.init.php` for one domain with one level per language (`/de/`, `/en/`), and `lang_redirect.php` when you map domains or want explicit home URLs. Both are init scripts in `template/inc_script/frontend_init/disabled/`; move the one you need one level up to activate it. See [Frontend script recipes](../../tips/frontend-scripts.md) for activation basics.

### One domain, one level per language

Use `lang.init.php` when every language is a top-level structure level:

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Create one top-level level per language and set its alias, for example `de` and `en`.
2. Copy `template/inc_script/frontend_init/disabled/lang.init.php` to `template/inc_script/frontend_init/lang.init.php`.
3. Edit the `$phpwcms['id_lang']` map in the script so each structure ID points to its language:

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Reload the site root.

When a visitor opens the root or any page outside the language levels, the script reads the browser's `Accept-Language` header, takes the first two letters and redirects with HTTP 301 to the matching language level. A visitor with `de-DE` goes to level 1, `en-US` to level 2. An unknown or missing language falls back to the site default language.

The redirect uses the level alias and the rewrite form set by the configuration: with `rewrite_ext = '/'` the visitor lands on `/de/` or `/en/`; with the default `.html` on `/de.html` or `/en.html`; without URL rewriting on `index.php?de`. A level without an alias is reached through `id=<structure ID>`.

On a language level the script also sets the document language and the default language to the level's language and switches the navigation root to that level. Other levels keep the site default language.

:::note
The root request always redirects; the site root does not render its own content while `lang.init.php` is active. Link the site root to the language levels and let the script choose the entry.
:::

:::tip
Only enable one browser-language redirect at a time. `lang.init.php` and the browser detection in `lang_redirect.php` both act on the root request and both load in alphabetical order.
:::

### Per-domain redirect with explicit home URLs

Use `lang_redirect.php` when each language has its own domain, or when the language home pages need full URLs that the level alias cannot express:

1. Copy `template/inc_script/frontend_init/disabled/lang_redirect.php` to `template/inc_script/frontend_init/lang_redirect.php`.
2. Edit `$_DOMAIN_REDIRECT` at the top of the script. Each entry maps a host name to the first-level structure ID, its language and the full home URL:

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Leave `$_DOMAIN_DETECT_BROWSER_LANG = true` to redirect root requests by browser language. With `false` the script leaves root requests alone.
4. Reload the sites.

The script sends HTTP 301 redirects:

- A visitor on a language level whose host does not match the level's entry is redirected to that entry's `HOME_URL`.
- A visitor on a language level whose structure ID is not listed in `$_DOMAIN_REDIRECT` is redirected to the `HOME_URL` of the first entry, which acts as the default.
- On the root, with browser detection on, the visitor is redirected to the `HOME_URL` whose `LANG` matches the browser language; an unknown language uses the first entry. With detection off the root renders normally.

The `HOME_URL` values are free: point them at `/de/`, `/en/`, a subdomain or a separate domain. The script only redirects. To also set the site language from the structure tree, pair it with `lang.init.php` (with `$_DOMAIN_DETECT_BROWSER_LANG = false` so only one script decides the root redirect).

### Different domains per language

`domaincheck.php` is the minimal variant: it checks the host of the current first-level level against a hard-coded domain and redirects to that domain while keeping the current page path through `rel_url()`. Copy it to `template/inc_script/frontend_init/domaincheck.php` and adapt the host names and level IDs. It does no browser language detection.

## Language blocks

Write text for a specific language inside a language block:

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

The legacy syntax works in the same way:

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

The closing tag repeats the language code, so `[LANG:de]…[/LANG:de]` closes with `[/LANG:de]` and `[de]…[/de]` closes with `[/de]`. Tags are case-insensitive. The language block keeps its content when the block language matches the active frontend language, and removes it otherwise. A block for `en` also stays visible when the active language is `en-gb`. Language blocks work in page content and in the page title, and only for languages in the allowed language list.

## Translation tokens

Write `@@custom_text@@` around a text that you want to translate per frontend language. When translation is enabled, phpwcms replaces the token with the translation of the active frontend language. The token text is trimmed before it is used.

The translations are stored per frontend language and edited in **Design** → **Template Translations**. The first render of a new token creates an entry for the active language with the token text as the default translation. In the list:

- The list shows **Token / Default Text** and **Translation** columns.
- Use **Filter** to show **All** tokens, **Missing translation** or **Translated** entries.
- Enter a translation and save it, or click **Add Token** to create a token entry by hand.
- Delete a token with its delete action.

Limits protect the generated language files:

- A token longer than the configured maximum token length is rendered as plain text and is not written to the language file. The default maximum is 1024 characters.
- A token that contains control characters is rendered as plain text and is not written to the language file.
- A language file that grows beyond the configured maximum file size no longer receives new entries. Existing translations still render, and new tokens render as their plain text. The default maximum is 1 MiB.
- Both limits can be set to unlimited in the configuration.

:::warning
A translation token is plain text only. Do not place code, HTML or binary data in a token text.
:::

:::note
Language block parsing and translation token parsing are enabled by default. An administrator can turn them off in **System** → **Configuration**.
:::

:::note
Language block tags and translation tokens are processed late in page rendering, after content parts are rendered.
:::

:::note
When content language handling is enabled, phpwcms uses the language of the structure level or article to resolve content.
:::

## Next steps

- Set the language of a level: [Level actions](../structure/02-level-actions.md).
- Set the language of an article: [Create an article](../articles/01-create-article.md).
- Translate file metadata: [Upload files](../files-images/02-upload-files.md).
- Browse the content part types: [Content parts](../content-parts/index.md).
