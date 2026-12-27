# ADR 0006: Live Concert Content and Facebook Evidence

## Status

Accepted

## Context

The Quarkus Roq site publishes upcoming and past B.S.T. concerts as static pages. Facebook event pages provide dates, lineups, venue details, cancellation updates, source links, and often an event image. Multi-day festival events and announcements do not always prove the date or occurrence of a B.S.T. performance. Concert content must remain editable without a CMS or a data-sync process.

## Decision

1. **One directory per concert.** Store each concert in `content/live/<yyyy>/<mm>/<dd>-<short-name>/index.md`, with its images beside the Markdown file. The directory's date agrees with the `date` frontmatter value. Roq derives the public URL `/live/<yyyy-mm-dd>/` from `date`; the short name is for readable source paths.
2. **Frontmatter.** Set `title`, `description`, and `date` (ISO `yyyy-mm-dd`). Add `city` and `venue` when known; an imported page with neither displays "Ort folgt" until the location is supplied. Omit `country` for Germany; set it explicitly for other countries (for example `Niederlande` or `Österreich`). External `links` are entries with `label` and `href`, including the matching Facebook event when available. Optional `gallery` entries name images in the concert directory.
3. **Derived values and times.** Do not store `monthLabel`, `year`, or a per-page `link`. Do not store `doors` or `start`, and do not duplicate event times on concert pages. Visitors follow the organizer's linked event for current times. The archive's year navigation lists only years with past concerts and is maintained in `content/live/index.html` when the first show in a new year becomes past.
4. **Images.** Use the first existing file in this order: `banner.jpg`, `banner.png`, `flyer.jpg`, `flyer.png`. When another image is used, set `teaser` to its filename in the same concert directory. Imported setlist-only pages may temporarily use the existing B.S.T. placeholder until an event image is supplied. Do not use a `flyer` frontmatter key. Prefer an actual event image; identify a substitute graphic as such in source notes.
5. **Markdown body.** Write a short factual introduction or a report. When other performing acts are identified, add `## Bands` followed by a bullet list of those acts. When a setlist can be assigned to this show, add `## Setlist` followed by a numbered Markdown list in song order. Keep setlists in Markdown, not frontmatter. Gallery images remain separate from the event image. Optional `videos` frontmatter entries use `title`, a YouTube `youtubeId`, and the original watch-page `href`; the concert layout embeds them through the shared video partial.
6. **Facebook evidence.** Open the individual event page, not just the list entry. Check B.S.T.'s participation, the exact performance date, venue, other performing bands, and later cancellation or lineup updates. Save its event URL in `links` and a usable title image in the concert directory. An event's start timestamp is not necessarily the band's performance time. For a multi-day festival, establish B.S.T.'s particular day before publishing. Do not publish canceled appearances, video premieres, or listening sessions as played concerts. Where sources conflict, record the evidence and the chosen interpretation before publishing.
7. **Verification.** Generate the site with `just roq-generate` and check the archive, concert URL, links, date, and images after adding or changing concert pages.

## Consequences

- Concert pages and their assets are self-contained static content. No CMS or source synchronization is required to build the site.
- Facebook source links remain visible to visitors and can be revisited when an event changes.
- Resolved concert evidence and image provenance are recorded in [live-sources.md](../live-sources.md).
- At the band's request, dated setlist-only entries can appear in the archive with missing images or links; those gaps and conflicting records are tracked in `research/TODO.md` until resolved.
