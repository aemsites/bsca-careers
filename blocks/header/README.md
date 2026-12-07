# header

Site **header** block. Purpose: utility links, logo, main navigation with a dropdown, and the "Find your next role" call to action.

## Authoring (Document Authoring)

Model: `fragment` (loaded automatically on every page; not placed in page content)

The header is built from the document named by the page's `nav` metadata, by default `/nav` (shared by all brands; each theme recolors it). The document has four sections, in this order (with three sections, the utility row is left out):

1. **Utility links:** a bulleted list of links (e.g. Pay my premium, Employers, Brokers, Providers).
2. **Brand:** a paragraph with the logo image (linked to `/` automatically when authored without a link), then a paragraph with the site name link ("Careers").
3. **Main navigation:** a bulleted list of links. A nested list under an item makes that item a dropdown (e.g. Life at Blue Shield → Our people, Our workplace model, Awards & recognition). A dropdown's parent label may be plain text instead of a link; it becomes a button that opens the dropdown without navigating. Paragraph-wrapped labels and inline formatting are supported.
4. **Call to action:** one link (shown as a pill button).

All text, links and images come from the document; the block adds only the "Menu" drawer title and accessible labels.

## Behavior

- **Desktop (1200px and wider):** two rows: a utility bar, then logo + centered navigation + call to action. Dropdowns open on hover or keyboard focus as a full-width blue bar with a notch under the trigger, and close on mouse-out, focus-out or Escape. A linked trigger still navigates on click; an unlinked trigger opens the dropdown on click, Enter or Space without navigating.
- **Below 1200px:** an 80×80 menu button at the far left opens a drawer from the left edge (max 320px wide) with a blue "Menu" title bar, all links (dropdown links always visible, indented) and the call to action. The page behind is dimmed and made inert; the button turns into a cross; the cross or Escape closes the drawer.
- **992–1199px:** the utility bar is still shown above the menu-button row.
- Root-relative links stay in the same tab; full web URLs open in a new tab throughout the header.
- The header is not sticky; it scrolls with the page.

## Supported variations

No variations.

Interface text comes from the placeholders sheet (`/placeholders/global`, keys Header.*); the code keeps the current text as the default. See the author guide, "Placeholders: interface text".

## Universal Editor fields

N/A (Document Authoring project)
