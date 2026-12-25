# Setlist Helper research export

Source: signed-in `BST` account at https://www.setlisthelper.com/setlist, read on 2026-12-25.

`setlists.csv` transcribes all 32 rows from the account overview. Dates and times retain the site's US format and values. Empty locations are empty in the account overview. These are setlist records, not necessarily confirmed concerts; alternate versions and possible rehearsal entries remain separate.

All 32 original song CSV exports are preserved in `raw/`. `songs.csv` combines their 213 ordered song rows with the setlist name. The original `SequenceNumber` column gives the song order. The right-hand song pane sometimes lagged behind selection, so pane snapshots were not used as source data. The original download for `Metalhöhle` included a trailing space before `.csv`; the copy in `raw/` uses the setlist name without that space.

Items to verify against other sources before publishing:

- `Castle` is dated 2025-05-31 in Setlist Helper, while `content/live/2025/05/30-revolt-castle/index.md` is dated 2025-05-30.
- `HOA 2024` has a 2024 gig date but was created in 2025.
- `Hamburg City Doom - 1 - Alternativ` and `Johstock All` / `Johstock 60` appear to be alternate sets for the same dates.
- `Crown J2` and `DiB J2` have no location and may not be concert records.
- `Hellhokah` differs in spelling from the existing `Hellhookah` site entry.

This research export does not change published Live content.
