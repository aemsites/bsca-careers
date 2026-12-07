# footer

Site **footer** block. Purpose: logo, fair hiring notice, company and legal link lists, social icons, utility links and copyright.

## Authoring (Document Authoring)

Model: `fragment` (loaded automatically on every page; not placed in page content)

The footer is built from the document named by the page's `footer` metadata, by default `/footer` of the brand's own site (each brand site, and each Dev/Stage/Prod site, has its own `/footer`). The document has six sections, in this order:

1. **Brand:** a paragraph with the white logo image, linked.
2. **Notice:** a heading (e.g. "Fair hiring practices") and paragraphs with links.
3. **Link groups:** for each group, a bold label paragraph (e.g. "Our company", "Legal notices") followed by a bulleted list of links.
4. **Social:** a bulleted list of icon images, each linked to the social profile (the image alt text is the link's accessible name).
5. **Utility:** a bulleted list of links.
6. **Legal:** the copyright / disclaimer paragraph.

A footer with three sections (Stellarus) uses the brand, link groups and legal sections. Authors enter each link-group label as a bold paragraph; on Stellarus (`body.stellarus`) the block renders those labels as `h3` elements, shown in the light heading weight (`--font-weight-heading-light`, 200). On the other brands they stay paragraphs.

A link to `#cookie-preferences` (or a list item with the text "Cookie preferences") opens the OneTrust preference center. The click is handled by Blue Shield's `scripts/cookieprefs.js` (used as delivered, loaded with OneTrust by `scripts/consent.js`); on sites without OneTrust (Stellarus) the footer hides the item.

## Behavior

- **992px and wider:** a charcoal band with four columns (logo | notice | link groups side by side | social icons), a black utility bar with right-aligned links separated by "|", and a white copyright band.
- **Below 992px:** all columns stack; social icons sit in one row.
- **Below 768px:** narrower 15px gutters (Blue Shield); utility links stack vertically.
- **Below 768px:** on Ascendiun the side gutters stay 32px (theme value).
- **Three-section footer (Stellarus):** an accent line, then a 2-column grid (the brand spans both columns) that becomes brand (2fr) + 3 link columns from 1041px, then a divider and the centered copyright.
- **New tabs:** in the six-section footer, links in the notice and social sections open in a new tab. In a three-section footer, every link to a site other than the brand's own (the logo link's host) opens in a new tab.
- Text links underline on hover.

Ascendiun keeps the same authored sections. Its navigation link groups use the existing `--body-font-size-m` theme token; notice paragraphs and inline links inherit `--body-font-size-s` from the footer. The block does not redefine the theme's typography, and other themes are unchanged.

Ascendiun's notice H2 ("Fair hiring practices") is 24px at every width, using `--heading-font-size-xl` below 768px and `--heading-font-size-l` from 768px to follow the existing responsive theme scale.

## Supported variations

No variations.

Interface text comes from the placeholders sheet (`/placeholders/global`, keys Footer.*); the code keeps the current text as the default. See the author guide, "Placeholders: interface text".

## Universal Editor fields

N/A (Document Authoring project)
