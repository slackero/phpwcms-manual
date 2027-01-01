---
title: Newsletter subscribers
description: View, filter, import and export newsletter subscribers and their verified status.
sidebar_position: 2
---

# Newsletter subscribers

The subscriber list holds every email address that subscribes to your newsletters. Open **Communication** in the main menu and choose **Newsletter subscribers** to view the list, check the verified status, import addresses from a CSV file or export the list.

:::note
Only super admin users can open the page. The **Communication** menu also requires newsletter permissions in your usergroup.
:::

![Newsletter subscribers overview with action buttons, filters and subscriber table](/img/manual/communication-subscribers/01-subscribers.webp)

## Subscriber list

The card **Overview Subscribers** lists all subscribers with columns **Email** and **Name**. Pagination controls sit in the filter toolbar above the table and appear when the list has more than one page.

Use the toolbar above the table:

- **Add recipient** opens the form for a new subscriber.
- **Delete duplicates** removes duplicate email addresses from the list.
- **Import** opens the CSV import page.
- **Export selection** downloads the subscriber list as an HTML table file named `*_newsletterRecipients.html`.

Use the filter row to narrow the list:

- The eye button shows active subscribers.
- The eye-slash button shows inactive subscribers.
- The envelope button shows subscribers of the newsletter lists.
- Enter a term in the filter box to filter by email address or name, and click **Filter**.

Each row offers three actions:

- The pencil button opens the subscriber for editing.
- The eye button marks the subscriber as verified. A green eye means verified; click it to switch the address to not verified.
- The trash button deletes only that subscriber row. Duplicate entries of the same address stay in the list; use **Delete duplicates** to remove them.

## Add or edit a subscriber

1. Click **Add recipient** or the pencil button of a subscriber.
2. Fill in **Email** and **Name**.
3. Select the **Subscription** lists the subscriber belongs to.
4. Switch **Status** **Activated** on when the address is verified.
5. Click **Create** or **Update** to save and stay on the form, **Save & close** to save and return to the list, or **Close** to return without saving.

:::note
A subscriber row can belong to more than one subscription list.
:::

:::note
Subscribers register through the newsletter subscription content part and confirm their address by the verification link in the registration mail.
:::

## CSV import

1. Click **Import** to open the card **Import of newsletter recipients**.
2. Prepare a CSV or TXT file with one subscriber per line and the email address in the first column. The page shows the format as `emailA;nameA` and `"emailB";"nameB"`.
3. Click **Select CSV file** and choose the file.
4. Enter the **Delimeter**. The default is `;`.
5. Select the **Subscription** lists for the imported addresses.
6. Switch **Status** **Activated** on when the imported addresses are verified.
7. Submit the form to import the addresses. The result page reports the imported entries.

:::note
The import reads the email address from the first column and the name from the second column.
:::

## Export

Click **Export selection** to download the subscriber list as an HTML table file named `*_newsletterRecipients.html`. The export respects the active filter and the active or inactive selection. It contains the columns **verified**, **email**, **name**, **last change**, **all** and one column per subscription list. The download opens in a new browser tab or window.

## Next steps

- Write and send an issue: [Newsletter](01-newsletter.md).
- Create subscription lists: [Newsletter subscriptions](03-subscriptions.md).
- Add the subscription form to a page: [Newsletter content part](../content-parts/27-newsletter-cp.md).
