---
title: Poll
description: Run a single-choice poll and show results as percentage bars after voting.
sidebar_position: 31
---

# Poll

Use the **Poll** content part to add a single-choice vote. Visitors select one choice and submit it, then see the results as percentage bars; each visitor can vote once per IP address.

![Poll settings in the article editor](/img/manual/poll/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| CSS [class] | Optional CSS class for the poll container. |
| Button text | Text on the vote button. |
| Choices | Answer choices, one per line. Each line pairs with the image at the same position. |
| Image | Optional image for each choice. Select images from the file center and use the arrow buttons to set the order. |
| Size | **Max. width** and **Max. height** limit the choice images in pixels. **Click enlarge** sets the enlarge option for selected images. |

### Example choices

```text
Yes
No
Not sure
```

## Notes

:::note
Choices are plain text. Line breaks define the order of the answers.
:::

:::note
Image order matches choice order. The first image belongs to the first choice line.
:::

:::note
Leave the image field empty to show text-only choices.
:::

:::note
The result shows each choice, its image, a percentage, and a bar.
:::

:::note
**Max. width** limits the choice images. Leave **Max. height** at 0 to keep the image proportions.
:::

:::note
The vote form and the result use the same image size limits.
:::

:::note
**Click enlarge** is stored with the images but does not change poll images in this version.
:::

:::note
Visitors see the result immediately after voting. Later visits from the same IP address show the result table.
:::

:::note
The poll stores only the vote totals. It does not keep individual vote records.
:::

:::warning
Each visitor votes once per IP address. After voting, the form is replaced by the result table.
:::

:::warning
Changing the order of choice lines also changes which stored total belongs to which text.
:::

## See also

- [Form](25-form.md)
- [Guestbook/comment](28-guestbook.md)
- [Frontend login](34-frontend-login.md)
