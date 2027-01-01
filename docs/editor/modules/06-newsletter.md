---
title: Newsletter
description: Create newsletter issues, manage subscription lists and subscribers, and send newsletters from the browser.
sidebar_position: 6
---

# Newsletter

The newsletter tools are part of phpwcms core and sit under **Communication** in the main menu, not under **Modules**. Newsletter pages require super admin rights. The **Communication** menu also requires newsletter permissions in your usergroup.

- [Newsletter](../messaging/01-newsletter.md): create issues, fill in content, and send them.
- [Newsletter subscribers](../messaging/02-subscribers.md): view, filter, import, export, and verify addresses.
- [Newsletter subscriptions](../messaging/03-subscriptions.md): create and manage subscription lists.

## Key facts

- Enter placeholders such as `###RECIPIENT_NAME###` in the **HTML newletter content** or **TEXT newletter content** field of the issue form. Click a placeholder badge to insert it into the last focused field.
- Switch **Newsletter active** on and save the issue to build the queue. The send view opens from the paper plane icon on the overview row. The icon appears for an active issue that has a queue.
- When the issue has a **TEXT newletter content** body, the mailer uses it as the plain text alternative. Without a text body, the mailer converts the HTML content to plain text.

:::note
The issue form has no send button and no save-as-duplicate checkbox. The row actions in the overview are edit (pencil), duplicate (copy), and delete (trash).
:::

:::note
A queue entry has one of four states: unsent, sent, error, or reset (never sent). A send selects only unsent entries. Failed recipients with error state are not retried on the next send.
:::

:::warning
Re-activating the issue resets old unsent entries and rebuilds the queue.
:::

## See also

- Create and send an issue: [Newsletter](../messaging/01-newsletter.md).
- Manage recipients: [Newsletter subscribers](../messaging/02-subscribers.md).
- Manage lists: [Newsletter subscriptions](../messaging/03-subscriptions.md).
- Add the subscription form to a page: [Newsletter content part](../content-parts/27-newsletter-cp.md).
