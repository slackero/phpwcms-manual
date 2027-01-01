---
title: Newsletter
description: Create newsletter issues, manage their send queue and send them to your subscribers.
sidebar_position: 1
---

# Newsletter

The **Communication** menu contains three entries: **Newsletter**, **Newsletter subscribers** and **Newsletter subscriptions**. Use **Newsletter** to write an issue, prepare its recipients and send it. phpwcms 2.x does not offer internal messaging between backend users in this menu; the old Message center and New message pages are not reachable. Contact forms and other frontend forms send their data by email.

:::note
Only super admin users can open the newsletter pages. The **Communication** menu also requires newsletter permissions in your usergroup and shows only the entries those permissions allow.
:::

![Newsletter overview page with Communication menu, empty issue list and Create new buttons](/img/manual/communication-newsletter/01-newsletter.webp)

## Newsletter overview

Open **Communication** in the main menu and choose **Newsletter**. The card **Overview Newsletter** lists all issues with these columns:

| Column | Meaning |
| --- | --- |
| Subject | Subject line of the newsletter. |
| Language | Newsletter language. |
| Start date | Publication date of the newsletter. |
| Last sending | Date and time of the last send batch. |
| Total/Queuing/Sent/Open | Number of recipients in total, in the send queue, sent and opened. |

Click **Create new** to open an empty newsletter form. On a row, the pencil button opens **Edit newsletter**, the copy button creates a **Duplicate**, and the trash button deletes the issue. The paper plane button starts the send view for an active issue that has a queue.

## Create a newsletter

1. Open **Communication** and choose **Newsletter**.
2. Click **Create new**.
3. Fill in the fields and content of the issue.
4. Switch **Newsletter active** on to build the send queue. All verified recipients of the selected subscriptions are added to the queue in chunks when you save.
5. Click **Save & close** to store the newsletter and return to the overview.
6. Open the send view with the paper plane button to send the issue.

:::warning
Deactivating **Newsletter active** deletes unsent rows from the queue. Activating the newsletter again resets old unsent rows and rebuilds the queue.
:::

## Fields

| Field | Purpose |
| --- | --- |
| Start date | Publication date shown in the overview. |
| Subject | Subject line. Required. |
| From name | Sender name shown in the email. |
| From email | Sender email address. Must be a valid address. |
| Reply email | Reply-to address of the newsletter. Must be a valid address. |
| Language | Language of the newsletter. |
| Subscription | Subscription lists that receive the issue. **All subscriptions** sends to every verified subscriber. |
| Template | Optional newsletter template that wraps the content. |
| HTML newletter content | HTML body of the email, edited in the WYSIWYG editor. |
| TEXT newletter content | Plain text body of the email. |
| Placeholder | Click a placeholder badge to insert it at the cursor position in the last focused HTML or text content field. |
| Status | Switch **Newsletter active**. The note **All recipients will be taken over to sending queue** explains the effect. |

The available placeholders are `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` and `###OPENER###`. The sender replaces them per recipient. `###OPENER###` inserts the tracking image that counts an opened newsletter.

:::note
The **Open** counter counts the tracking image `###OPENER###`. Recipients without HTML mail receive a text version of the HTML content.
:::

## Send a newsletter

1. Open the send view with the paper plane button in the newsletter overview.
2. **Send newsletter** is enabled when you enter a valid **Test email** address or check **Yes, send newsletter to all recipients!** in the **Confirm sending** part. There is no separate send-test action.
3. Enter a **Test email** address and click **Send newsletter** to send a test message to that address. When a test address is filled in, the button sends only to the test address. A test message does not touch the send queue.
4. To send to all queued recipients, leave **Test email** empty and check **Yes, send newsletter to all recipients!**
5. Optionally select the **Recipient** count per loop and the **Pause** in seconds between batches.
6. Click **Send newsletter**.
7. Keep the browser window open during the send process. The **Send process** card shows the progress of the batches.

:::warning
Save the newsletter before you send it. Changes that are not saved are not used for the send.
:::

:::warning
The send is driven by the open browser window. Do not stop the send process, otherwise a recipient may receive the newsletter more than once.
:::

## Next steps

- Manage subscribers: [Newsletter subscribers](02-subscribers.md).
- Group recipients into lists: [Newsletter subscriptions](03-subscriptions.md).
- Add the subscription form to a page: [Newsletter content part](../content-parts/27-newsletter-cp.md).
- Read the module overview: [Newsletter](../modules/06-newsletter.md).
