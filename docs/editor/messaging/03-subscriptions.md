---
title: Newsletter subscriptions
description: Create and manage subscription lists that group newsletter recipients.
sidebar_position: 3
---

# Newsletter subscriptions

Subscription lists group newsletter recipients, for example one list per topic or per language. Open **Communication** in the main menu and choose **Newsletter subscriptions** to view all lists, their subscriber counts and their actions.

:::note
Only super admin users can open the page. The **Communication** menu also requires newsletter permissions in your usergroup.
:::

![Newsletter subscriptions overview with empty list and Create new mailing list buttons](/img/manual/communication-subscriptions/01-subscriptions.webp)

## Subscription list

The card **Overview Newsletter subscriptions** lists every list. When no subscription list exists yet, the card stays empty.

- The row **All subscriptions** is present when at least one subscription list exists and shows the number of all subscribers.
- Every other row shows the subscription name, the number of **Subscribers** and the actions for the list.

Each list row offers these actions:

- The pencil button opens the form **Edit newsletter subscription**.
- The eye button switches the list between active and not active. A green eye means active; a warning-colored eye means inactive.
- The trash button deletes the list.

:::note
The active state of a list controls whether visitors can choose it in the newsletter subscription form on the website.
:::

:::note
A newsletter issue sends only to the subscriptions selected in its **Subscription** field. **All subscriptions** sends to every verified subscriber.
:::

## Create a subscription list

1. Open **Communication** and choose **Newsletter subscriptions**.
2. Click **Create new mailing list**.
3. The form **Add newsletter subscription** opens. Enter **Name**.
4. Enter **Info** for the list description shown to subscribers.
5. Click **Add newsletter subscription** to store the list, or **Cancel** to return to the overview without saving.

## Edit a subscription list

1. Click the pencil button of a list or the list name. The form **Edit newsletter subscription** opens.
2. Change **Name** or **Info**.
3. Click **Save subscription**.

## Delete a subscription list

1. Click the trash button of a list that has no subscribers.
2. Confirm the question **Delete mailing list**.

A list that still has subscribers cannot be deleted. Its trash button is disabled and shows the hint **Mailing list cannot be deleted because subscribers exist**. Remove the subscribers from the list or delete the subscribers first.

## Next steps

- Write and send an issue: [Newsletter](01-newsletter.md).
- Manage the recipients of a list: [Newsletter subscribers](02-subscribers.md).
- Add the subscription form to a page: [Newsletter content part](../content-parts/27-newsletter-cp.md).
