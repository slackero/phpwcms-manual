---
title: "Create your first page"
description: "Walk through creating a structure level, an article and content, then preview and publish the page."
sidebar_position: 5
---

# Create your first page

This tutorial walks you through the complete editor workflow on a small example: you add a new section to the site, write an article, publish it and check the result in the frontend.

## What you will do

- Create a structure level named **News**.
- Create an article inside it.
- Add a content part with text.
- Preview the page and publish it.

## Before you start

- You are signed in to the backend with a user account that can edit articles. See [Log in to the backend](02-login.md).
- The account has the permissions for articles and structure levels.

## 1. Create a structure level

1. Open **Articles** in the main menu and choose **Article center**.
2. Click **Actions** on the **Home** row and choose **Insert structure level**.
3. Fill in **Category title** with `News`.
4. Click **Save & close**.

The new level appears in the structure tree below the home page.

![Structure tree with the new News level below Home](/img/manual/structure-tree/01-structure-tree.webp)

## 2. Create an article

1. Click **Actions** on the **News** row and choose **Create new article**.
2. The form **Article basis information** opens on the **Content** tab.
3. Fill in **Article title** with `Welcome to our news`.
4. Optional: fill in **Subtitle** and **Article alias**.
5. Click **Create** to save the article and stay on the form.

![New article form on the Content tab with the News level preselected](/img/manual/create-article/01-article-basis.webp)

## 3. Add content

1. Close the article form with **Save & close**, then open the article again from the **Article center** with the pencil button on its row.
2. At **Add new content part**, choose a content type from the drop-down list, for example **Plain text** or **Text w/image**, and click **Add new content part**.
3. Enter your text in the content part form.
4. Click **Save & close**.

The content part now appears in the content part stack of the article.

![Article with one content part in the Main column block](/img/manual/edit-and-publish/01-article-stack.webp)

## 4. Preview and publish

1. Click **Preview** in the article header to open the article in the frontend.
2. To publish, click the pencil button next to the article title to reopen the basic details.
3. Switch to the **Settings** tab and make sure **Active** is switched on.
4. Optional: set a **From** date to schedule the start, or an **Ends** date to hide the article later.
5. Click **Save & close**.

The page is now visible to visitors under the **News** level.

:::tip
Open the structure tree again and click the level name to check the level in the frontend. The level and its articles appear as soon as the level is active.
:::

## What you learned

- Structure levels organize the site and hold articles.
- An article has basic details, images, meta data and settings, plus a stack of content parts.
- The **Active** switch in the article settings controls whether visitors see the article.
- **Preview** shows the result without leaving the backend.

## Next steps

- Learn the terms in depth: [How phpwcms works](04-concepts.md).
- Add images and files: [Upload files](../editor/files-images/02-upload-files.md).
- Explore all content part types: [Content parts](../editor/content-parts/index.md).
- Edit, move and sort articles: [Edit and publish an article](../editor/articles/02-edit-and-publish.md), [Move and sort](../editor/articles/03-move-and-sort.md).
