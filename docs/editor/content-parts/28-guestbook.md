---
title: Guestbook/comment
description: Collect visitor entries in a guestbook or comment list with optional captcha, login, and image upload.
sidebar_position: 28
---

# Guestbook/comment

Use the **Guestbook/comment** content part to add a sign form and a list of visitor entries for a guestbook page or for comments on an article. Entries are stored apart from the article text, so editing the article does not delete them.

![Guestbook and comment settings in the article editor](/img/manual/guestbook/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout of the form, entry list, and messages. |
| Alias ID | ID of another Guestbook/comment content part whose entries this part shows and collects. Leave empty for a separate thread. |
| Listing | **List all entries** shows all entries on one page. **List** paginates and uses **Per page** for the number of entries on each page. |
| Show for users logged in only | Visitors who are not logged in see a login hint instead of the form and list. |
| Post for users logged in only | The list stays public. Visitors who are not logged in see a login hint instead of the form. |
| Image upload | Allows an image with each entry. Set the **Filesize** limit for uploads. |
| Sorting | **Date/time Descending** shows newest entries first. **Date/time Ascending** shows oldest entries first. |
| Verification | Enables the captcha. **Captcha code length** sets the number of characters in the code. |
| URL | **Enable remote URL validation** checks a posted website address before accepting the entry. |
| Banned words | Words filtered from entries, separated by spaces. |
| Flooding | Minimum time in seconds between two posts. **Set cookie** also sets a cookie for the check. |
| Notify by email | Sends a notice for each new entry to the email address you enter. |
| Edit | Opens the list of existing entries so you can edit or trash them. |

## Notes

:::note
Entries are stored separately from the article. Edits to the article do not remove them.
:::

:::note
Login-only options use the visitor's frontend login status. The site needs a Frontend login content part for visitors to sign in.
:::

:::note
Email notifications use a default message unless a custom notification message is installed.
:::

:::note
The entry form lets visitors show their email address, hide it, or show an obfuscated address.
:::

:::note
The **Per page** value applies only when **Listing** is set to **List**.
:::

:::note
Entries are sorted by their creation date and time.
:::

:::note
The **Banned words** list filters new and existing entries.
:::

:::note
With **Image upload** on, visitors can attach one image in JPG, GIF, or PNG format.
:::

:::tip
Use the same **Alias ID** in several content parts to share one entry thread.
:::

:::warning
Mark an entry as trash in the **Edit** area to hide it from the list.
:::

:::warning
Messages that contain link markup are treated as spam and hidden from the list.
:::

## See also

- [Frontend login](34-frontend-login.md)
- [Form](25-form.md)
- [Newsletter](27-newsletter-cp.md)
