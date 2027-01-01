---
title: Create an article
description: Add a new article to a structure level and fill in its title and basic details.
sidebar_position: 1
---

# Create an article

Articles hold the content of a page. Every article belongs to one structure level, and you create it from that level.

## Before you start

- You are signed in to the backend with access to **Articles** in the main menu. See [Log in to the backend](../../getting-started/02-login.md).
- You know the structure level the article should belong to. See [Structure tree](../structure/01-structure-tree.md).

![Content tab of the Article basis information form for a new article](/img/manual/create-article/01-article-basis.webp)

1. Open **Articles** in the main menu and choose **Article center**.
2. Click **Actions** on the level where the article should appear and choose **Create new article**.
   You can also use **New article** in the main menu; then pick the level in the **Category** field of the form.
3. The form **Article basis information** opens with four tabs: **Content**, **Images**, **Meta data**, and **Settings**.
4. On the **Content** tab, **Category** shows the structure level of the article. Change it to move the article to another level.
5. Fill in at least the **Article title**. It is required.
6. Optional fields on the same tab:
   - **Subtitle**: a second line under the title.
   - **Article alias**: the part of the web address for this article. The buttons **Article alias**, **Parental alias**, and **Site structure** propose an alias from the title, the parent level, or the full structure path.
   - **Hide**: hides the title in the frontend.
   - **Language**: available when your installation uses more than one language. Use the picker to link the article to its counterpart in the default language.
   - **Alias ID**: the ID of another article whose content and metadata this article shows.
   - **Use this article's header data**: keeps the header data of this article when **Alias ID** is set.
   - The editor below the fields holds the article summary text.
7. Use **Create** to save the article and stay on the form, or **Save & close** to save and return to the structure tree. **Cancel** leaves without saving.

After saving, the article appears under its level in the structure tree. The next step is to add content to it: see [Edit and publish an article](02-edit-and-publish.md).

## Next steps

- Move the article to another level: [Move and sort](03-move-and-sort.md).
- Change the level or its articles: [Level actions](../structure/02-level-actions.md).
- Browse the content part types: [Content parts](../content-parts/index.md).
