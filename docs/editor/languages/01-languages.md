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
5. Below the field, the sibling translations of the linked entry are listed as links.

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

The translations are stored per language in files under `template/template_lang/`. The first render of a new token creates an entry in the file of the active language with the token text as the default translation. Edit the translations in **Design** → **Template Translations**:

- The list shows **Token / Default Text** and **Translation** columns.
- Use **Filter** to show **All** tokens, **Missing translation** or **Translated** entries.
- Enter a translation and save it, or click **Add Token** to create a token entry by hand.
- Delete a token with its delete action.

Limits protect the generated language files:

- A token longer than the configured maximum token length is rendered as plain text and is not written to the language file. The default maximum is 1024 characters.
- A token that contains control characters is rendered as plain text and is not written to the language file.
- A language file that grows beyond the configured maximum file size no longer receives new entries. Existing translations still render, and new tokens render as their plain text. The default maximum is 1 MiB.
- Both limits can be set to unlimited in the configuration.

## Backend language parsing

The setting `be_lang_parse` in **System** → **Configuration** controls language block parsing for backend text. It is in the **Language & charset** group and offers three values:

| Value | Meaning |
| --- | --- |
| `false` | Backend language block parsing is off. This is the default. |
| `BBCode` | Backend language blocks use square-bracket tags. |
| `BraceCode` | Backend language blocks use curly-brace tags. |

## Notes

- Language block parsing is enabled by default and is controlled by the setting `lang_parse`. Translation token parsing is enabled by default and is controlled by the setting `i18n_parse`.
- Language block tags and translation tokens are processed late in page rendering, after content parts are rendered.
- The setting `use_content_lang` uses the language of the structure level or article when resolving content.
- A translation token is plain text only. Do not place code, HTML or binary data in a token text.
