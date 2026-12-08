# article-header

Custom **article-header** block. Purpose: Blog story header: category links, title, date, byline with share links, then a full-width hero image or video.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: auto-built on Template = blog-article pages (scripts.js buildAutoBlocks); it can also be authored as an Article Header table (then the automatic one is not built). Key/value rows Roles, Topics, Publication Date, Author, Author Title, Author Image from page metadata (several authors separated by `;`, matched by position across the author fields); a row with the title (any heading level, or a single plain-text row when there is no heading); a row with the hero that directly follows the title (picture paragraph or Embed (video) block); a row with a nested share block. Without a Publication Date the header shows no date.

## Supported variations

No variations.

Category links (the story's Roles and Topics) open the Blog listing; since the Roles and Topics filters were removed, they no longer filter it. They darken on hover without an underline, as on live. They retain the
site's visible keyboard-focus outline; fonts, labels and category destinations are unchanged.

The share row: a Share table in the story (moved into the header), then page metadata `Share: off` / `Share position: left | right | center`, then the site default `/fragments/share` (default: shown; right of the byline, or left without one). See blocks/share/README.md.

## Universal Editor fields

N/A (Document Authoring project)
