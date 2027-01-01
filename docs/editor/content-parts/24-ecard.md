---
title: E-card
description: Let visitors pick an image and send it with a personal message as an e-card by email.
sidebar_position: 24
---

# E-card

Use the **E-card** content part to show a pick-and-send greeting card form. A visitor chooses an image, enters sender and recipient details and an optional message, and the site mails the card to the recipient.

![E-card content part form](/img/manual/ecard/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Subject | Subject line of the e-card email. Leave empty to use the image caption. |
| Selector | How the visitor picks a card: **Radio button** shows a radio button under each image; **JavaScript functionality** uses your hover and click code on the caption. |
| onMouseOver | Code that runs when the visitor points at a card caption. Used in JavaScript mode only. |
| onClick | Code that runs when the visitor clicks a card caption. Used in JavaScript mode only. |
| onMouseOut | Code that runs when the visitor leaves a card caption. Used in JavaScript mode only. |
| Image | Images offered as cards. Pick them in the image browser, then order them with **Move up** and **Move down**. |
| Alignment | Alignment of the card chooser: **Left (default)**, **Center**, or **Right**. |
| Size | Card image size. Set **Max. width** and **Max. height** in pixels. Leave one value at 0 to keep the image proportional. |
| Column | Number of card images per row, from 1 to 25. |
| Image space | Horizontal space between card images in pixels. |
| Click enlarge | Stored with the content part, but the e-card renderer does not use it; the option has no effect. |
| Title/e-card | One caption line per image, in the same order as the images. A line starting with `~` is used as caption only and the image is not offered as a card. Add a second part after `\|` to keep the first line for the chooser list. |
| Form tmpl | HTML layout of the form. |
| Sent tmpl | HTML layout of the message shown after a successful send. |
| Mail tmpl | HTML layout of the email that the recipient receives. Leave empty to use the built-in layout. |

## Configure the e-card

1. Optional: enter the email **Subject**. Leave it empty to use the image caption as subject.
2. Choose the **Selector**: **Radio button** or **JavaScript functionality**. Fill in **onMouseOver**, **onClick**, and **onMouseOut** only for JavaScript mode.
3. Pick the card images with the image browser, then order them with **Move up** and **Move down**.
4. Set **Alignment**, **Size** (**Max. width** and **Max. height**), **Column**, and **Image space**.
5. **Click enlarge** has no effect on e-cards; leave it off.
6. Enter one caption line per image in **Title/e-card**. A line starting with `~` is shown as caption only and is not offered as a card.
7. Optional: edit the **Form tmpl**, **Sent tmpl**, and **Mail tmpl** layouts.
8. Click **Save & close**.

## Notes

:::note
A successful send shows the confirmation text and mails the card right away. Nothing is stored in the backend.
:::

:::note
The form, confirmation, and mail layouts use placeholders such as `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, and `###ECARD_SUBJECT###`. The chooser list replaces `###ECARD_CHOOSER###`; a form tag is added around your layout automatically, so leave out `<form>` tags.
:::

:::note
The card is sent with the email settings of the site.
:::

:::warning
The visitor must enter valid sender and recipient email addresses. When an address is missing or invalid, the form shows an error and keeps the entered values.
:::

## See also

- [Form](25-form.md)
- [Images](09-images.md)
- [File center](../files-images/01-file-center.md)
