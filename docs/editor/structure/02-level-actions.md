---
title: Level actions
description: Add, copy, move and edit structure levels with the Actions menu and the level form.
sidebar_position: 2
---

# Level actions

Every level row in the structure tree has an **Actions** menu. Use it to add levels and articles, to reorder or copy levels, and to delete them.

![Actions menu of a structure level](/img/manual/level-actions/01-actions-menu.webp)

1. Open **Articles** in the main menu and choose **Article center**.
2. Click **Actions** on the row of the level you want to work with.
3. Choose an action:

   | Action | What it does |
   | ------ | ------------ |
   | **Insert structure level** | Opens the level form. The new level is placed inside the current level. |
   | **Create new article** | Opens the article form with this level already selected. |
   | **Copy structure level** | Marks the level for copying. After that, a paste button appears on the other level rows. Click the paste button on the target level row. Its tooltip reads **Paste in structure level**. This copies the level there together with its articles and child levels. |
   | **Cut structure level** | Marks the level for moving. After that, a paste button appears on the other level rows. Click the paste button on the target level row. Its tooltip reads **Paste in structure level**. This moves the level there. |
   | **Sort up** | Moves the level one position up among its neighbors. |
   | **Sort down** | Moves the level one position down among its neighbors. |
   | **Delete structure level** | Marks the level and everything inside it as deleted. |

:::note
Sort commands only work when the level has a neighbor in that direction. A level cannot be moved inside itself.
:::

## Edit a structure level

Click the pencil button to open the level form.

![Structure level form](/img/manual/level-actions/02-level-form.webp)

The form header shows the parent level, for example **Site structure (Child of): Home**. The most common fields:

| Field | Use |
| ----- | --- |
| **Category title** | The name shown in menus and the structure tree. Required. |
| **Category alternative title** | A second name for the level, if you need one. |
| **Alias this category** | The part of the web address for this level. The buttons next to it fill the alias from the title and the parent. |
| **Page title** | Overwrites the page title in the browser tab. |
| **Keywords** | Keywords for search engines. |
| **Category infotext** | Free description text for the level. |
| **Template** | The layout template used for pages of this level. |
| **Settings** | Optional settings file that overrides the default settings for this level. |
| **Sort value** | Manual position among sibling levels. |
| **Ordering of assigned articles** | How articles of this level are listed: manually, by date or by title, ascending or descending. |

More switches for visibility, cache, search and social sharing follow further down the form. Use **Update** to save and stay on the form, **Save & close** to save and return to the structure tree, or **Cancel** to leave without saving.

The **Frontend menu status** section holds the visibility switches:

| Switch | Effect |
| --- | --- |
| **Hidden** | The level stays reachable by URL but is left out of menus |
| **Visible when active** | Shows the level in menus only while it is active |
| **Visible for users logged on only** | Locks the level and every level below it for anonymous visitors; they are sent to the frontend login form |

See [Protect content with frontend login](../protect-content/01-protect-content.md) for the login form setup and the related content part and file switches.

:::tip
When `usergroup_support` is enabled in `include/config/conf.inc.php`, the form shows an additional **Access (User groups)** selector. The setting is experimental and the frontend does not evaluate the stored groups yet.
:::

## Next steps

- Learn how the tree is organized: [Structure tree](01-structure-tree.md).
- Create an article inside a level: [Create an article](../articles/01-create-article.md).
- Reorder levels and articles: [Move and sort](../articles/03-move-and-sort.md).
