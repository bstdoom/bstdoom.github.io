# B.S.T. - Hamburg City Doom 

A [Quarkus Roq](https://iamroq.dev/) based band website for Hamburg's finest doom metal band.

## Content

### News

Wir sind wieder da!

## Archiv

Lars Live Premiere: [Cause of Deaf Fest](https://www.kph-hamburg.de/veranstaltungen/detail/cause-of-deaf-fest-2026/10-10-2026), 10.10. - Bambi

## Project Architecture

The static site is the root Gradle project. It contains the Kotlin support
classes, Qute templates, content, JSON data, assets, and generated release
pages. `gradle/build-logic` remains an included build for shared build logic.

## Live content

Each concert lives in `content/live/<yyyy>/<mm>/<dd>-<slug>/index.md`. Put its event image and
gallery images in the same directory. The Markdown body contains the event
description or, after the show, its report. Frontmatter holds `title` and `date`,
plus `city` and `venue` when known. `country` defaults to `Deutschland`; set it
for shows in other countries. Roq derives the public URL
`/live/<yyyy-mm-dd>/` from `date`; the cards derive their month and archive year
from it too. Event images are selected from the concert directory in this order:
`banner.jpg`, `banner.png`, `flyer.jpg`, `flyer.png`. Only when none exists, set
`teaser` in frontmatter to another image filename. Imported concert pages may
temporarily have no event image or external link while those details are being
collected. Banners and explicit teasers fill
the large event image; flyers use the flyer presentation. Optional `links` use `label` and `href`.
List other acts in a Markdown `## Bands` section with bullets, and songs in a
Markdown `## Setlist` section with a numbered list. Past shows can also have a
`gallery` list in frontmatter. Gallery entries are image filenames from the
concert directory. Roq uses `date` to place concerts into the upcoming or past
list when the site is generated. Event times remain on the linked organizer page.
When adding the first past concert of a new year, add that year to the `years` list
in `content/live/index.html` for the archive navigation.

## Getting Started

Start the Roq development server:

```bash
just roq-serve-dev
```

Then open [http://localhost:8082](http://localhost:8082).

You can use any editor you want for the project, but we recommend using **IntelliJ IDEA Community Edition** downloaded
using the [Toolbox App](https://www.jetbrains.com/toolbox-app/).

## Generating the Static Site

Generate the static HTML, CSS, JavaScript, and assets with:

```bash
just roq-generate
```

The output is written to `build/roq/`. To serve an existing generated
output directory, run:

```bash
just roq-serve
```
