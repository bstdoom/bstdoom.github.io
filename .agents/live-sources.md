# Live sources and resolved evidence

This file preserves source decisions for the static concert archive. The content
and image for each published show live together under `content/live/`; the
matching Facebook event URL, when available, is in that page's `links` field.
See [ADR 0006](adr/0006-live-concert-content-and-facebook-evidence.md) for the
content conventions. Band confirmations below were given on 26 December 2026.

## Confirmed concert and setlist decisions

| Date | Decision |
| --- | --- |
| 06.04.2018 and 07.04.2018 | `Crown (70)` and `Doom in Bloom (60)` are the played setlists. `Crown J2` and `DiB J2` were alternative proposals, not a 22.03.2018 show; their local research exports were removed. `Chance` is a B.S.T. song, despite the raw `-- Chance` label. |
| 06.07.2018 | `Johstock All` is the played setlist. `Johstock 60` was another version for the same day and was removed from the local research export. |
| 08.–09.11.2019 | B.S.T. did not play Doom Over Vienna XIV, despite the Facebook listing. No concert page. |
| 19.10.2019 | B.S.T. played Metal Inferno on Saturday, 19.10. The Setlist Helper timestamp of 20.10. is not the performance date; the setlist itself is correct. Setlist.fm identifies the venue as Kulturwerkstatt, Paderborn; the concert page now uses that venue. |
| 28.05.2010 | Setlist.fm lists five songs at Bambi galore, Hamburg, but reports zero attendees. The page was added at the band's request with the recorded five-song list and a link to the source. |
| 17.11.2018 | Setlist.fm lists B.S.T. and Apostle of Solitude at Horst, Saarbrücken, but no songs and zero attendees. The page was added at the band's request with a link to the source. |
| 01.10.2021 | Setlist.fm lists `Die Hoffnung` and `Ride On` at Fundbureau, Hamburg (one attendee). These available songs were added to the existing concert page. |
| 30.04.2022 and 29.04.2023 | B.S.T. did not play the planned 2022 Hamburg City Doom show because of scheduling. HCD Vol. 2 took place on 29.04.2023, but B.S.T. also cancelled that appearance; the band corrected an earlier mistaken confirmation on 26.12.2026. Neither date has a B.S.T. Live page. Both 2022 setlists are unused planning lists. The 2023 event poster at https://hamburgcitydoom.de/hcd02/website.png depicts B.S.T. but predates the cancellation. The Facebook event names 10.11.2023 with Isole as B.S.T.'s replacement date; that show has its own page and distinct setlist. |
| 11.11.2022 | B.S.T. played Doom Over Vienna XVI on Friday, 11.11.; the `Doom over Vienna 2022` setlist is correct. The multi-day Facebook event alone does not establish the performance day. |
| 06.01.2024 | `3 Kinks - Marx` is the played setlist for Of Doom and Death in Markthalle/MarX. |
| 30.05.2025 | The Castle setlist is correct, but its Setlist Helper date of 31.05. is wrong. The show was on 30.05. Akraia's cancellation is omitted from the B.S.T. page by editorial decision. |
| 23.07.2022 | Time For Metal identifies the 2. Metalhöhle Open Air as taking place in a private garden in Schönkirchen; its poster names Monkeberger Weg. The page uses `Schönkirchen` and the general venue label `Privatgarten`, not a private street address. The article and organizer Facebook page are linked from the concert page. |
| 19.11.2022 | The metal.de Hammer Of Doom report confirms B.S.T. played the Saturday at Posthalle, Würzburg. The page uses `Posthalle` and links the report. |
| 13.05.2023 | At the band's direction on 26.12.2026, the Setlist Helper entry dated 29.03.2023 was identified as the Little Devil Doom Day V show. The official [Little Devil event page](https://littledevil.nl/2023/13-5-2023-little-devil-doom-day-v-2023-officium-triste-en-magma-rise-hun-en-pentacle-en-b-s-t-d-en-the-drowning-uk-en-tortured-spirit-d.html) confirms the date, venue, billing and flyer. The page keeps the six-song Setlist Helper order; setlist.fm independently lists five songs for the same show. |
| 02.09.2023 | The B.S.T. setlist record identifies the Johstock show at Johstock-Wiese, Oberhaun; the concert page now uses that venue and links the setlist record. |
| 01.03.2024 | Setlist Helper lists the Full Metal Osthessen set on 03.02.2024, but setlist.fm records B.S.T. at Dorfgemeinschaftshaus Niederjossa on 01.03.2024 (four attendees). The [festival running order](https://x-crash.de/das-full-metal-osthessen-veroeffentlicht-running-order) and [X-Crash report](https://x-crash.de/full-metal-osthessen-xi-niederjossa-dgh-01-03-2024-03-03-2024) also place B.S.T. on 01.03. The concert date and source path were corrected to 01.03.2024; the raw CSV remains unchanged in Research. |
| 25.07.2024 | The [Headbangers Open Air running order](https://www.metal.de/konzerte/headbangers-open-air-2024-505607/) confirms B.S.T. on 25.07.2024 at the festival grounds in Brande-Hörnerkirchen. The source flyer and event link are on the page. |

The 14.02.2026 Valentines-Doomsday appearance was cancelled. The 04.03.2025
video premiere and 30.07.2022 album listening session were not concerts.
Thirteen additional dated Setlist Helper shows were published at the band's
request; missing images, links, or venue details are tracked by GitHub Issues
#95–#107 until supplied. Two further records from Setlist.fm were added at the
band's request: 28.05.2010 at Bambi galore, Hamburg, and 17.11.2018 at Horst,
Saarbrücken. Both pages link to their Setlist.fm record; the 2018 record has no
songs listed.

## Event image provenance

- Twenty-two published image files are byte-for-byte copies of Facebook event
  images saved during the event review of 25 December 2026. Their original
  event URLs are in the corresponding pages' `links` fields. The Ghostconcerts
  `banner.jpg` is a Facebook event stage photo rather than a designed flyer.
- Eight flyer files were already present in Git commit `4841a2b` before the
  separate Facebook image research export. Their external original sources
  were not recorded. They belong to these concert pages:
  - [10.11.2023 Isole](../content/live/2023/11/10-revolt-isole/index.md)
  - [06.01.2024 Of Doom and Death](../content/live/2024/01/06-of-doom-and-death/index.md)
  - [01.06.2024 Tidefest](../content/live/2024/06/01-tidefest/index.md)
  - [10.01.2025 Vicious Tones](../content/live/2025/01/10-vicious-tones-vol-ii/index.md)
  - [14.01.2025 Thronehammer](../content/live/2025/01/14-thronehammer/index.md)
  - [30.05.2025 Castle](../content/live/2025/05/30-revolt-castle/index.md)
  - [23.11.2025 Hellhookah](../content/live/2025/11/23-revolt-hellhookah/index.md)
  - [10.10.2026 Cause of Deaf Fest](../content/live/2026/10/10-cause-of-deaf-fest/index.md)

Facebook's original event images may differ from the eight earlier assets, so
the event links should not be presented as confirmed image sources for them.
- Four additional setlist-derived pages now have event flyers sourced from public event materials:
  - [23.07.2022 Metalhöhle](../content/live/2022/07/23-metalhoehle/index.md): event poster hosted by [Time For Metal](https://time-for-metal.eu/wp-content/uploads/2022/07/Metalhoehle_2022_Plakat.jpg).
  - [13.05.2023 Little Devil Doom Day V](../content/live/2023/05/13-little-devil-doom-day/index.md): official Little Devil event banner at [littledevil.nl](https://littledevil.nl/images/2023-05-13_Eventbanner_doomday.jpg).
  - [01.03.2024 Full Metal Osthessen](../content/live/2024/03/01-full-metal-osthessen/index.md): official festival flyer from the [FMO 2024 archive](https://www.full-metal-osthessen.de/wp-content/uploads/FMO_web.jpg).
  - [25.07.2024 Headbangers Open Air](../content/live/2024/07/25-headbangers-open-air/index.md): flyer hosted by [Vampster](https://vampster.com/wp-content/uploads/HEADBANGERS-OPEN-AIR-2024-Flyer.jpg); the flyer itself includes B.S.T. in the billing.
