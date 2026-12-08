# columns

Custom **columns** block. Purpose: Side-by-side columns of content; with 'alternating', image/text rows whose image side follows the cell order; with 'curve', the page header (H1 and intro beside a photo with a curved corner).

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: one row per line of columns, one cell per column. With 'alternating': each row has a media cell (image, optionally followed by a YouTube link for a video: youtube.com/watch, youtu.be, /embed/ or /shorts/) and a text cell (optional H3, paragraphs, lists, links); the cell order sets the side: image cell first = image left, text cell first = image right (to zigzag, swap the cell order on every other row).

With 'curve' (page header, formerly Hero (page)): each row has a text cell (H1 and intro paragraphs) and a photo cell. **The cell order sets the side:** text cell first = photo on the right (curve on its bottom-left corner); photo cell first = photo on the left (curve on its bottom-right corner). The curve always faces the text. On mobile the photo stacks above centered text. A row without a photo shows the title only. Usually the first block on the page; the section below it starts 30px lower, as on the source. On BSC pages, an immediately following alternating Columns section starts 90px lower instead, matching the source header-to-content spacing.

At desktop widths (992px and up), Ascendiun uses the same shared media-radius tokens as Blue Shield for the `curve` variation. The lower corner facing the text is curved and mirrors with the authored cell order. Below that breakpoint, stacked photos remain square. Other Ascendiun UI corners remain square.

In `alternating`, a link alone in its paragraph shows as a bold inline link (not a pill button), and links to other websites open in a new tab on every brand (see "Links in New Tabs" in docs/authoring/README.md). The video player opens only after the visitor accepts cookies; before that the poster links to the video on YouTube.

BSC alternating video posters open a paused YouTube player (`autoplay=0`); playback starts only when the visitor presses Play inside the player. Consent, modal sizing, closing, and focus restoration are unchanged. Other brands retain their existing autoplay behavior.

## Supported variations

| Variation | Option class |
| --- | --- |
| Alternating (image side set by cell order) | `alternating` |
| Curve (page header; photo side set by cell order) | `curve` |

Interface text comes from the placeholders sheet (`/placeholders/global`, keys Video.Play, Video.PlayTitled); the code keeps the current text as the default. See the author guide, "Placeholders: interface text".

## Universal Editor fields

N/A (Document Authoring project)
