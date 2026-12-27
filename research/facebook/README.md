# Facebook event research

This folder is an independent export from B.S.T.'s Facebook **Events** section, reviewed on 25 December 2026. Concert identities and dates used in the Live archive were checked against Setlist Helper; see [live-import.md](../live-import.md) for the decisions.

- [events.csv](events.csv): all 36 events visible in the past-events list, with dates, titles, locations, source links, and event type or cancellation notes.
- [details.md](details.md): facts from the individual event descriptions, including other bands, doors and start times where present. Facebook's event start may differ from the actual performance time.
- [flyers.csv](flyers.csv): mapping from Facebook event ID to the downloaded title image. The original download names are retained under `flyers/raw/`. All those files contain JPEG data despite some `.avif` and `.png` filename extensions supplied by Chrome/Facebook.
- `flyers/by-event/<facebook-event-id>.jpg`: JPEG copies with reliable extensions and stable names for later use. Tilburg and Marburg share one source flyer but have separate event-ID copies.

Title images were saved for **35 of 36** event pages. The 30 April 2022 Hamburg City Doom page has no clickable cover photo on Facebook; its list thumbnail is the generic Bambi galore image. The band confirmed it did not play that 2022 date. HCD Vol. 2 took place on 29 April 2023, but B.S.T. also cancelled that appearance. The 14 February 2026 entry remains a cancelled B.S.T. appearance. The 4 March 2025 video premiere and 30 July 2022 album listening session were not concerts. Two-day festival dates do not establish B.S.T.'s particular performance day unless another source confirms it: the band confirmed Friday 11 November 2022 for Doom Over Vienna XVI and confirmed that they did not play Doom Over Vienna XIV in 2019. Metal Inferno 2019 explicitly lists B.S.T. on 19 October.
