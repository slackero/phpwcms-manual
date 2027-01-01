---
title: Newsletter
description: Let visitors subscribe to newsletter lists with a double opt-in confirmation mail.
sidebar_position: 27
---

# Newsletter

Use the **Newsletter** content part to add a subscription form. Visitors enter their email address and optional name, choose one or more lists, and confirm the subscription through a verification mail; the newsletter module uses confirmed addresses for sending.

![Newsletter subscription form settings in the article editor](/img/manual/newsletter-cp/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Subscription | Lists offered in the form. Move lists from the right column to the left. Select **All subscriptions** to offer every list. |
| Label email | Label for the email input. |
| Table align | Alignment of the form: **Default**, **Left**, **Center**, or **Right**. |
| Label name | Label for the optional name input. |
| Button text | Text on the submit button. |
| Label subscr. | Legend above the list checkboxes. |
| All subscr. | Label of the all-subscriptions checkbox. |
| Info text | Paragraph above the form. |
| Success text | Message shown after a valid submission. `{NEWSLETTER_EMAIL}` is replaced by the subscriber address. |
| URL 1 | Page to open after the subscriber confirms the address. |
| URL 2 | Page to open after the subscriber deletes the address. |
| ReCAPTCHA | Bot protection: **Off**, **Invisible reCAPTCHA**, or **ReCAPTCHA v2**. |
| Settings | Site key, secret key, and display options for the selected reCAPTCHA type. |
| Regist.email | Verification mail for new subscribers. |
| Logoff.email | Mail for existing subscribers who update their address. |
| Change.email | Verification mail for changed addresses. Uses the registration mail when empty. |

## Notes

:::note
Mail texts accept `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}`, and `{DATE:m/d/Y}`. Use `[SUBJECT]...[/SUBJECT]` to set the mail subject.
:::

:::note
Leave a mail field empty to use the built-in verification message.
:::

:::note
Label and button text accept `@@...@@` language tags. For example, `@@Subscribe@@` uses the translation for the visitor's language.
:::

:::note
When you offer exactly one list, visitors see no checkbox. The form subscribes them to that list.
:::

:::note
Visitors must confirm the address through the mail before the address counts as verified.
:::

:::note
If **URL 1** or **URL 2** is empty, the subscriber stays on the confirmation page after the action.
:::

:::note
The form styles follow the active site template. The alignment option applies where the template supports it.
:::

:::warning
A subscriber who changes an existing address must confirm the lists again.
:::

## See also

- [Newsletter subscriptions](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Languages](../languages/01-languages.md)
- [Newsletter module](../modules/06-newsletter.md)
