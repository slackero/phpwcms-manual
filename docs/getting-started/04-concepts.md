---
title: "How phpwcms works"
description: "Learn the building blocks of a phpwcms website: structure levels, articles, content parts, templates, files, languages and users."
sidebar_position: 4
---

# How phpwcms works

A phpwcms website is built from a few simple parts. Once you know them, every page and every menu entry in the backend makes sense. This page explains the parts and how they fit together.

## The building blocks

| Part | What it is | Where you work on it |
| ---- | ---------- | -------------------- |
| **Structure level** | A page or section of the navigation. Levels form a tree; the home page is the top level. | [Structure tree](../editor/structure/01-structure-tree.md) |
| **Article** | The content of one page. Every article belongs to exactly one structure level. A level can hold several articles. | [Articles](../editor/articles/01-create-article.md) |
| **Content part** | One block inside an article: a text with image, a rich text block, a gallery, a form, a shop product list, and so on. Articles stack content parts from top to bottom. | [Content parts](../editor/content-parts/index.md) |
| **File** | An image, document or other upload. Content parts refer to files in the file center. | [Files and images](../editor/files-images/01-file-center.md) |
| **Template** | The layout of the page and the markup of content parts. Templates decide where content parts appear on the page. | [Templates](../integrator/templates/01-template-system.md) |
| **User and usergroup** | Backend accounts and their permissions. The permission groups decide which menus and actions a user sees. | [Users and usergroups](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Module** | Optional functionality such as shop, calendar, newsletter, glossary, banner ads or statistics. | [Modules](../editor/modules/01-shop.md) |

## From level to page

1. A visitor opens a web address, for example the address of the **News** level.
2. phpwcms looks up the structure level and shows its articles. Which articles appear and in what order comes from the level settings or from the [structure tree](../editor/structure/01-structure-tree.md).
3. For an article, phpwcms collects the article details (title, subtitle, alias, dates, status) and its [content parts](../editor/content-parts/index.md) in order.
4. A page layout and a template set give the page its frame: header, navigation, main column, side columns and footer. The main column usually shows the article's main content parts.
5. Replacement tags and language markup are resolved, and the finished page is sent to the browser.

:::tip
You do not have to understand templates to create content. As an editor you work with structure levels, articles and content parts; the template decides how the result looks.
:::

## Roles and the backend

The backend menu is the same for every user, but what you see depends on your usergroup:

- **Editors** create and edit structure levels, articles, content parts, files and module entries.
- **Administrators** manage users, usergroups, file storage, image processing, SEO, cache settings, whitelabel branding, updates and the backend modules.
- **Integrators** build and customize templates, layouts, replacement tags and frontend scripts.

## Where next

- Follow the hands-on walkthrough: [Create your first page](05-first-page.md).
- Get familiar with the interface: [Backend tour](03-backend-tour.md).
- Jump to your role: [Editor](../editor/index.md), [Administrator](../administrator/index.md), [Integrator](../integrator/index.md).
