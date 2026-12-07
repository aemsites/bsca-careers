# header

Site **header** block. Purpose: utility links, logo, main navigation with a dropdown, and the "Find your next role" call to action.

## Authoring (Document Authoring)

Model: `fragment` (loaded automatically on every page; not placed in page content)

The header is built from the document named by the page's `nav` metadata, by default `/nav` of the brand's own site (each brand site, and each Dev/Stage/Prod site, has its own `/nav`). The document has four sections, in this order; the utility section is optional, so a document with three sections has no utility links:

1. **Utility links:** a bulleted list of links (e.g. Pay my premium, Employers, Brokers, Providers).
2. **Brand:** a paragraph with the logo image (linked to `/` automatically when authored without a link), then a paragraph with the site name link ("Careers").
3. **Main navigation:** a bulleted list of links. A nested list under an item makes that item a dropdown (e.g. Life at Blue Shield → Our people, Our workplace model, Awards & recognition). A dropdown's parent label may be plain text instead of a link; it becomes a button that opens the dropdown without navigating. Paragraph-wrapped labels and inline formatting are supported.
4. **Call to action:** one link (shown as a pill button).

All text, links and images come from the document; the block adds only the "Menu" drawer title and accessible labels.

## Behavior

- **Desktop (1200px and wider):** two rows: a utility bar, then logo + centered navigation + call to action. Dropdowns open on hover or keyboard focus as a full-width blue bar with a notch under the trigger, and close on mouse-out, focus-out or Escape. A linked trigger still navigates on click; an unlinked trigger opens the dropdown on click, Enter or Space without navigating.
- **Below 1200px:** an 80×80 menu button at the far left opens a drawer from the left edge (max 320px wide) with a blue "Menu" title bar, all links (dropdown links always visible, indented) and the call to action. The page behind is dimmed and made inert; the button turns into a cross; the cross or Escape closes the drawer.
- **992–1199px:** the utility bar is still shown above the menu-button row.
- **No utility section (Blue Shield, Ascendiun):** the header keeps its normal look (logo size, fonts, links); only the empty top bar is hidden and the header height drops to `--nav-height-no-utility` (85px from 992px, 82px below).
- **Stellarus:** a single-row header (34px logo, pill links, glow call to action) with its own desktop breakpoint at 921px (`--nav-desktop-min-width`). It is sticky: after 24px of scrolling it shrinks from 81px to 65px with a frosted background. These styles are scoped to `body.stellarus`.
- Links to other websites open in a new tab; links to this site stay in the same tab (see "Links and new tabs" in docs/authoring/README.md).
- The link to the current page gets `aria-current="page"`.
- On Blue Shield and Ascendiun the header is not sticky; it scrolls with the page.

## Supported variations

No variations.

Interface text comes from the placeholders sheet (`/placeholders/global`, keys Header.*); the code keeps the current text as the default. See the author guide, "Placeholders: interface text".

## Universal Editor fields

N/A (Document Authoring project)
