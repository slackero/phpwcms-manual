---
title: Form
description: Build a form from configurable fields and mail or store the submitted values.
sidebar_position: 25
---

# Form

Use the **Form** content part to build a form from configurable fields. phpwcms checks the input, mails the values to one or more recipients, and can store each submission for download.

![Form content part form](/img/manual/form/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

The form has five tabs.

### Recipient & New message

| Field | Purpose |
| --- | --- |
| Subject | Subject line of the mail. Add a form field to put its value into the subject. Leave empty to use the default subject. |
| Recipient | Email address or addresses, separated by `;`, or an Email form field whose value becomes the recipient. |
| From email | Address used as sender: an address, the system address, or an Email form field. |
| From name | Name used as sender: your text, the system name, or a form field. |
| Copy to | Also send a copy. Pick a form field that receives the copy, or enter fixed addresses separated by `;`. A **Checkbox (email copy on/off)** field lets the visitor decline the copy. |
| Email of recipient must be different from sender | Reject the submission when the copy address equals a recipient address. |

### Texts

| Field | Purpose |
| --- | --- |
| Startup text (Default) | Text shown above the form until it is submitted. Choose Text or HTML. |
| On success | Message shown after a valid submission, or a redirect target. Choose Text, HTML, or Redirect. |
| On error | Message shown after a failed check, or a redirect target. Choose Text, HTML, or Redirect. |

### Form

| Field | Purpose |
| --- | --- |
| Alignment | Layout of the labels: labels on the left in table rows, labels above the fields, the modern layout, or a custom HTML layout. |
| Form class | Optional CSS class for the form. |
| Label wrap | Characters that wrap the label text. |
| Required mark | Character shown next to required fields. |
| Error class | CSS class for field error messages. |
| Novalidate | Turn off the browser's built-in form checks. |
| PHP validation | Name of a custom validation function. |
| Form fields | Your fields. Use **Add Field** to add a field card and **Expand all** or **Collapse all** to open or close all cards. |

Each field card has **Type**, **Name**, **Label**, size and max settings, **Required**, **Delete**, **Value**, **Placeholder**, **Error text**, **CSS class**, **CSS style**, and a sort handle.

Available field types are **Text (single-line)**, **Email**, **Telephone**, **URL (web address)**, **Number**, **Date**, **Time**, **Color picker**, **Range slider**, **Text (multi-line)**, **Text (spezial)**, **Hidden**, **Password**, **Select email menu**, **Select menu**, **Select country menu**, **List menu**, **Newsletter**, **Checkbox**, **Checkbox (email copy on/off)**, **Radio button**, **File**, **ReCAPTCHA**, **Invisible reCAPTCHA**, **Captcha code**, **Captcha image**, **Math spam protect**, **Send button**, **Reset button**, **Break**, and **Break text**.

For menu, checkbox, radio, and list fields, enter one option per line as `label-|-value`. The value is optional and defaults to the label.

### Template

| Field | Purpose |
| --- | --- |
| Custom HTML | Full layout for the **Custom** alignment mode. The placeholder menu inserts `{Field}`, `{ERROR:Field}`, and `{LABEL:Field}` tags. |
| Recipient template | Body of the mail to the recipient. Choose Text or HTML. |
| Copy template | Body of the copy mail. Check the box to reuse the recipient mail. |

### Result

| Field | Purpose |
| --- | --- |
| Save form results | Store every successful submission so you can download it. |
| Save user profile data | Show the **Save to field** select on fields and save values to frontend user profiles. |
| Disable form tracking | Leave out the form tracking token. Recommended for send-a-friend forms. |
| Download | Download all stored submissions of this form. The button shows the number of stored rows. |
| Delete all results of this form | Delete all stored submissions. Administrators only. |
| Allow download / API key | Allow a public download link with the API key. |

## Notes

:::note
Required fields show the required mark and must be filled in. Invalid email addresses are rejected.
:::

:::note
Upload fields accept files up to the given size and store them privately. The mail links to the file instead of attaching it, unless you choose to attach it.
:::

:::note
Captcha fields, **Math spam protect**, and reCAPTCHA fields are each allowed once per form.
:::

:::note
In the **On success** text you can insert the value of any form field with `{Field}`, the visitor's anonymized address with `{REMOTE_IP}`, and a copy address block with `[EMAIL_COPY]…[/EMAIL_COPY]`. Unknown placeholders are removed. The **On error** text does not replace form field values.
:::

:::note
In the **Recipient template** and **Copy template** mail bodies you can insert the value of any form field with `{Field}`, the visitor's anonymized address with `{REMOTE_IP}`, the page address with `{FORM_URL}`, and the date with `{DATE:format}`. Unknown placeholders are removed.
:::

:::note
In the custom HTML layout, the tags `{Field}`, `{LABEL:Field}`, and `{ERROR:Field}` insert a field control, its label, and its error text. Blocks between `[IF_ERROR:Field]` and `[/IF_ERROR]` show only when that field fails the check; use `[ELSE_ERROR:Field]` and `[/ELSE_ERROR]` for the passing case.
:::

:::tip
Add one **Send button** field at the end of the form so visitors can submit it.
:::

:::tip
With **Save form results** on, use **Download** on the **Result** tab to export the stored submissions.
:::

:::tip
**Allow download** creates a public link with the API key. Use **Reset** to create a new key, then copy the link.
:::

## See also

- [Email form generator [old]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [E-card](24-ecard.md)
