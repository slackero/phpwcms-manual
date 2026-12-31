---
title: Email form generator [old]
description: Build a simple contact form from one text block of field codes and mail the values.
sidebar_position: 26
---

# Email form generator [old]

The Email form generator [old] content part builds a simple form from a text block of field codes and mails the submitted values. This content part is deprecated. Use [Form](25-form.md) for new forms.

![Email form generator (old) content part form](/img/manual/email-form-old/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Subject | Subject line of the mail. |
| Recipient | Stored recipient address. The mail is always delivered to the global form recipient set by the administrator. |
| Button text | Text on the submit button. Default is **Send**. |
| Send as | Mail format: **Text** or **HTML**. |
| Form fields | Field definitions, one field per line, in the format `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Field codes

| Code | Meaning |
| --- | --- |
| `IT` | Single-line text field. |
| `IN` | Single-line text field that accepts numbers only. |
| `IP` | Password field. |
| `IH` | Hidden field. |
| `TA` | Multi-line text area. |
| `SM` | Select menu. Separate options with `#` as `value%text` pairs. |
| `SL` | Select list with multiple choices. |
| `IC` | Checkbox group. |
| `IR` | Radio button group. |
| `SC` | Country select menu. |
| `CA` | Captcha code with image. Always required. |

## Notes

- A `required` value of `1` marks the field as required. The captcha field is always required.
- Lines that do not start with a known field code are ignored.
- The content part uses a fixed layout without templates. It has no per-field error messages, no result storage, and no double opt-in.
- The form mail is sent as a plain text table to the global form recipient configured by the administrator.
- The form checks the referrer, limits the number of submissions per minute from the same address, and answers failed checks with a translated error page.
- Hidden fields you add manually can set the form language, character set, recipient name, error labels, and redirect targets.
- Use the current [Form](25-form.md) content part instead. It offers templates, field checks, result storage, uploads, and newsletter opt-in.
