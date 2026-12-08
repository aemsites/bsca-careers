# accordion

Custom **accordion** block. Purpose: Expandable question and answer list (FAQ).

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: one row per item: question cell (plain text) and answer cell (rich text: paragraphs, lists, links including mailto).

Behavior: built on native `<details>`/`<summary>`; only one item per block is open at a time (opening one closes the other). Links to other sites in the answers open in a new tab. In-page `#` links in a question are turned into plain text. A one-cell row becomes a question with an empty answer; extra cells are added to the answer. Completely empty rows are ignored. The question weight comes from the theme (`--accordion-label-font-weight`).

## Supported variations

No variations.

## Universal Editor fields

N/A (Document Authoring project)
