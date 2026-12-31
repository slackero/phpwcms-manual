---
title: Map
description: Show a location map on an uploaded graphic with clickable markers and info entries.
sidebar_position: 15
---

# Map

Use the **Map** content part to show a location map on a static map image provided by the template. You place each location as a point on that image. Visitors see a marker on the map and can click it to read the title, ZIP, city and info text of the location. This content part is file-based. It does not connect to Google Maps or OpenStreetMap.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Map content part form with map image selector and location list](/img/manual/map/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a map template file from the list, for example `default_map.html`. The list shows the map template files available in the template set and offers no default option. |
| Map | Select the map image from the available JPG, GIF and PNG images. Locations can be added only after you select an image. |
| X | Set the horizontal pixel position of the new location on the map image. |
| Y | Set the vertical pixel position of the new location on the map image. |
| Location title | Enter the name of the location. This field is required. |
| Zip, postal code | Enter the zip or postal code of the location. |
| City | Enter the city of the location. |
| Entry/info | Add the description of the location. |
| Location list | Shows the existing locations with their X and Y positions and title. Use the edit or delete button to change a location. |
| Text | Add an intro text that appears with the map. |

## Notes

- You must select a **Map** image before you can add locations.
- Enter a **Location title**. Saving a location without a title fails with an error.
- Click **open map** beside the **X** and **Y** fields to pick the position with a click on the map image. This fills both fields.
- The **Location list** saves with the **Save** button of the content part. Click **Save & close** after you add or edit locations.
- Each location marker on the map is clickable. It opens the info entry of that location.
- The map and its markers are drawn from the selected image and the stored coordinates. Map images live in the map folder of the template. Ask the administrator to add the map image to the template before you create the content part.
- The locations list is sorted by zip code and city.
- Use the **Text** field for an intro above or beside the map, depending on the template.
- The **X** and **Y** values are pixel positions on the map image. The position 0 is the top left corner of the image.
- The marker is drawn as a small rectangle centered on the position you set. The map image itself stays unchanged.
- A marker opens the info entry of its location on the same page. The page shows the title, ZIP, city and **Entry/info** text of that location.
- Click a marker again to show another location. The map keeps the selected location in the address of the page.
- **Delete** in the location list removes a location from the map. The location is not shown on the website afterwards.
- The **Template** setting controls the frame and the info box around the map. The list shows the map template files available in the template set.
- If the template set has no map template, the content part uses its built-in layout.
