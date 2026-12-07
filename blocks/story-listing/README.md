# story-listing

Custom **story-listing** block. Purpose: Searchable, sortable and paginated grid of employee stories.

The Roles and Topics filters were removed at the client's request (November 2026): visitors search and sort only.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: Configuration only: two-cell key | value rows (read with readBlockConfig). Search, sort, cards and pagination are built at runtime from the site query index merged with the external-stories sheet.

Off-site stories (`/blog/external-stories`) with **`video: Yes`** (also `yes`, `true`, `x`, `1`) show the play badge on their image in the listing cards; an empty `video` cell means no badge.

## Supported variations

No variations.

Interface text comes from the placeholders sheet (`/placeholders/global`, keys Global.SearchLabel, Global.SearchPlaceholder and Blog.*); the code keeps the current text as the default. See the author guide, "Placeholders: interface text".

## Universal Editor fields

N/A (Document Authoring project)

## Configuration rows

| Key | Value |
| --- | --- |
| Page Size | Stories per page (default: 9) |
| Sort | Default sort: Newest, Oldest, Title A-Z or Title Z-A (default: Newest) |
| Index | Optional query index URL (default: /blog/query-index.json) |
| External Stories | Optional external stories sheet URL (default: /blog/external-stories.json) |
| Path | Optional path prefix for index entries (default: /blog/) |
| Exclude | Optional comma-separated listing paths to drop (default: /blog, /blog/authors, /blog/search) |
| Search Label / Search Placeholder / Sort Label / No Results | Optional UI text overrides |

Rows from the removed filters (`Filters`, `Roles`, `Topics`, `Filter Values`, `Filter Label`, `Clear Label`, `Roles Label`, `Topics Label`) are ignored.

## Data sources

- Query index: EDS sheet JSON with columns path, title, description, image, imageAlt (the metadata Image alt), date (falls back to lastModified), roles, topics, author; roles/topics comma-separated
- External stories: EDS sheet JSON with columns title, url, image, description, date, roles, topics; off-site cards open in a new tab and on-site cards in the same tab, also after search, sort and page changes (see "Links in New Tabs" in docs/authoring/README.md).
  `image` is a path on this site (`/blog/external-images/<name>.jpg`, uploaded to that Document Authoring folder and previewed), so the card gets an optimized picture; images on other hosts are shown as plain, unoptimized images

URL state: ?q=&sort=&page= (defaults omitted); back/forward restores the view. Filter parameters (?role=, ?topic=, the previous site's ?c=), e.g. from the category links above a story's title, list every story and are dropped from the URL. Data loading lives in /scripts/story-index.js (loadStories, filterStories (keyword search), sortStories) for reuse.
