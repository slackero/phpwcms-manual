---
title: Newsletter
description: Create newsletter issues, manage subscription lists and subscribers, and send newsletters from the browser.
sidebar_position: 6
---

# Newsletter

The newsletter tools sit under **Communication** in the main menu. Use **Newsletter** to create and send issues, **Newsletter subscribers** to manage verified email addresses, and **Newsletter subscriptions** to manage the lists visitors can choose. Backend access needs newsletter permissions in your usergroup.

![Newsletter overview with issue list and Create new button](/img/manual/newsletter/01-newsletter.webp)

## Create a newsletter issue

1. Open **Communication** > **Newsletter**.
2. Click **Create new**.
3. Fill in **Subject**, **Start date**, and **Language**.
4. Enter **From name**, **From email**, and **Reply email**.
5. Select the **Subscription** lists, or keep **All subscriptions**.
6. Select a **Template** when you use a newsletter layout.
7. Write the **HTML newletter content** and **TEXT newletter content**.
8. Click **Save & close**.
9. Open the issue and click **Send newsletter** to start the send view.

## Fields

| Field | Purpose |
| --- | --- |
| Subject | Required mail subject. |
| Start date | Publication date shown in the newsletter overview. |
| Language | Language of the newsletter. |
| From name | Sender name in the mail. |
| From email | Validated sender address. |
| Reply email | Validated reply address. |
| Subscription | Select one or more lists, or **All subscriptions** for every list. |
| Template | Optional template folder that wraps the content with a layout. |
| HTML newletter content | HTML mail body in the WYSIWYG editor. Line breaks are kept. |
| TEXT newletter content | Plain text mail body. |
| Newsletter active | Builds the send queue for the selected verified recipients. |
| Save entry as duplicate | Stores a copy of the issue. |

## Newsletter overview

The overview lists each issue with **Subject**, **Language**, **Start date**, **Last sending**, and counters for **Total/Queuing/Sent/Open**. Open an issue to edit it, duplicate it, or start sending.

## Sending

1. Open a saved issue and click **Send newsletter**.
2. Enter a **Test email** address and send a test first.
3. Type `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###`, or `###OPENER###` in the HTML or text content where personal data or links belong.
4. Confirm the send and keep the browser window open until the process finishes.

Sending is started per newsletter from your browser. It is not run by a cron job. Leaving the page or stopping the process can cause duplicate sends. When **Newsletter active** is on, verified addresses of the selected lists are copied to the send queue. Turning it off removes unsent queue entries.

## Subscribers and lists

- **Newsletter subscriptions** lets you add, edit, delete, and activate subscription lists. Each list shows its recipient count.
- **Newsletter subscribers** lists addresses with verification state. You can toggle verification, edit a subscriber, delete an address, and import a CSV file.
- The CSV import expects the email address in the first column.
- Subscribers confirm their address through the verification link. Only verified addresses receive newsletters.
- The subscription content part provides the public signup form on a page. Add the **Newsletter** content part to an article to show it.

## Notes

- The newsletter is part of the core, not a separate module.
- The send queue keeps three states for each recipient: unsent, sent, and error. Failed recipients are retried when you send again.
- A recipient without HTML mail setup receives the plain text version.
- Re-activating an existing issue resets old unsent queue entries and rebuilds the queue.
- Contact records from the Addresses module are unrelated to newsletter subscribers.
