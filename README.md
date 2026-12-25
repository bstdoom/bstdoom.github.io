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

Each concert lives in `content/live/<yyyy>/<mm>/<dd>-<slug>/index.md`. Put its flyer and
gallery images in the same directory. The Markdown body contains the event
description or, after the show, its report. Frontmatter holds `title`, `date`,
`monthLabel`, `year`, `city`, an optional `venue` and `flyer`, and a stable `link` under
`/live/`. An optional `teaser` image fills the large event banner; otherwise it
uses the flyer. Optional `links` use `label` and `href`; past shows can also have
`setlist` and `gallery` lists. Gallery entries are image filenames from the
concert directory. For upcoming shows, add `doors` and `start`
times. Roq uses `date` to place concerts into the upcoming or past list when
the site is generated; use a date and time with a timezone for upcoming shows.
When adding the first concert of a new year, add that year to the `years` list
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
