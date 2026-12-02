# hero

Custom **hero** block. Purpose: Page-opening image with a headline and call to action.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: row 1: background image; row 2: heading (H1 or H2) and an optional CTA link in its own paragraph.

## Supported variations

| Variation | Option class |
| --- | --- |
| Home | `home` |
| Centered | `centered` |

Page headers (H1 and intro text beside a photo with a curved corner) are the **Columns (curve)** block, formerly Hero (page).

The hero title takes the global heading styles for its level (font, size, weight and line height from `styles/styles.css` and the brand tokens): an H1 uses `--heading-font-size-xxl` (3.6rem on Blue Shield and Ascendiun), an H2 or H3 the section-heading size with the light weight `--font-weight-heading-light`. The block only adds the colour on the photo, the text shadow, the letter spacing and the text transform. Ascendiun's hero uses the existing heading sizes and line height from `styles/themes/ascendiun/ascendiun.css`. Its CTA text uses the existing `--heading-font-size-s` scale token (18px at all widths). The block does not redefine the theme's typography or change the authored heading or links.

## Hero or Banner?

Both take the same table (row 1: image, row 2: heading, copy and link).

- **Hero** opens the page: one per page, first on the page, the page's H1. Its image loads first (it is the LCP image). Options: `home` (full-width photo, large headline), `centered` (text intro: eyebrow, H1, buttons side by side; Stellarus careers).
- **Banner** is a band further down the page, with an H2. Options: `locations` (map beside the text on a dark band), `statement` (large text on a blue band, no image), `image-cta` (photo inside the content width with a headline and button).

Used on (17 Nov 2026): Hero on the Blue Shield home and Ascendiun careers, Hero (centered) on Stellarus careers, Banner (locations) on the Blue Shield home and Ascendiun careers, Banner (statement) on Growth and development, Banner (image-cta) on Life at Blue Shield.

## Universal Editor fields

N/A (Document Authoring project)
