---
title: Addresses
description: Manage address and contact records in the backend and show them in a frontend address locator.
sidebar_position: 8
---

# Addresses

The Addresses module manages company and contact records in the backend. Public, active records appear in a filterable address locator on the frontend. Open **Modules** in the main menu and choose **phpwcms Addresses**.

![phpwcms address management with Add entry button, country filter, and address list](/img/manual/addresses/01-addresses.webp)

## Add an address

1. Open **Modules** > **phpwcms Addresses**.
2. Click **Add entry**.
3. Fill in **Company** or **Name**. Company or last name is required.
4. Enter the postal address and contact details.
5. Select **Country** and, when needed, the countries in **Also for**.
6. Turn on **Public** to show the entry in the frontend locator.
7. Keep **Active** on and save the entry.

## List view

The page heading is **phpwcms address management**. The list shows **Company/Name**, **City**, **C**, **S**, and **Actions**.

- Type in the search field to filter by first name, last name, company, city, zip code, street, addition, or email.
- Select a country in the **- Country -** filter to limit the list.
- Use the status buttons to switch between active and inactive entries.
- Choose the number of rows per page in the list selector.
- Use the actions to edit, verify, or delete an entry.

## Fields

| Field | Purpose |
| --- | --- |
| Representation office | Marks the entry as a representative office. |
| Company | Company name. Company or **Name** is required. |
| Location | Location name for the entry. |
| Title / Forename / Name | Person fields. |
| Street / Addition / City / Zip code / Region | Postal address. |
| Country | Main country of the entry. |
| Also for | Additional countries where the entry appears in the locator. |
| Phone / Fax / Mobile / Website / Email | Contact fields. Email format is validated. |
| Language | Entry language. |
| Files | Attached files with descriptions. |
| Annotation | Free text note. |
| Zip code area | Grouping value for the locator. |
| Geo latitude / Geo longitude | Coordinates for map output. |
| Get coordinates | Fills latitude and longitude from the postal address. |
| Show map | Opens a Google Maps link to the coordinates. |
| Sort | Sort order in the frontend locator. |
| Public | Only public entries appear in the frontend locator. |
| Active | Record state. |

## Frontend locator

1. Create or edit the article that should show the address list.
2. Add the `{PHPWCMS-ADDRESS-LOCATOR}` placeholder to the article text or template.
3. Save and publish the article.

The locator shows only records with **Public** and **Active** on. Visitors can filter by continent, country, city, zip code, and free text. Each card shows the contact data, and optional contact persons and attached files expand inside the card.

## Notes

- The locator layout is fixed and follows the site's Bootstrap styles. It has no template selection.
- Entries are ordered by **Sort**, zip code, and company.
- **Get coordinates** needs the street, zip code, and city.
- Deleting an entry hides it. It does not remove the record from the database.
- There is no CSV import or export for address records.
- Newsletter subscribers are separate from this module. They live under **Communication**.
