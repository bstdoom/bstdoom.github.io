# Setlist Helper research export

Source: signed-in `BST` account at https://www.setlisthelper.com/setlist, read on 2026-12-25.

The original account overview had 32 rows. `setlists.csv` now contains 29 after the band rejected `Johstock 60` in favor of `Johstock All` and identified `Crown J2` and `DiB J2` as alternate proposals on 26 December 2026. Dates and times retain the site's US format and values. Empty locations are empty in the account overview. These are setlist records, not necessarily confirmed concerts; two unused planning lists remain separate.

The 29 retained song CSV exports are in `raw/`. `songs.csv` combines their 189 ordered song rows with the setlist name. The original `SequenceNumber` column gives the song order. The right-hand song pane sometimes lagged behind selection, so pane snapshots were not used as source data. The original download for `Metalhöhle` included a trailing space before `.csv`; the copy in `raw/` uses the setlist name without that space.

Items to verify against other sources before publishing:

- `HOA 2024` has a 2024 gig date but was created in 2025.
- `Hellhokah` differs in spelling from the existing `Hellhookah` site entry.

Confirmed matches and, at the band's request, all 13 additional distinct dated
shows were added to Live content as Markdown setlists. Two unused Hamburg City
Doom planning lists remain only in research. See [live-import.md](../live-import.md)
and [TODO.md](../TODO.md) for open details.
The band confirmed on 26 December 2026 that the `Castle` setlist is correct for
30 May 2025 and its Setlist Helper date of 31 May is wrong.
The band confirmed they did not play the planned Hamburg City Doom show on
30 April 2022. HCD Vol. 2 took place on 29 April 2023, but B.S.T. also did not
play there. Neither planning list is published. The 10 November 2023 show has
a distinct setlist on its Live page.
The band confirmed `Crown (70)` and `Doom in Bloom (60)` as the valid lists for
6 and 7 April 2018; the J2 proposals were removed from the local export.
