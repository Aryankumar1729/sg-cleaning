# Photos and videos

Until real ones are added, the site shows free-licence stand-in photos from Wikimedia Commons (and, for the home hero, Pexels), credited in the footer. Photos and videos of S.G Shine & Shield's own work are the single biggest improvement the site can get.

Every stand-in and video slot is set in one file: `src/config/media.ts`.

## Photo slots

Every service has one photo slot, named by its id in `src/config/site.ts`. It shows on that service's row on `/services` (4:3 at 240px wide on desktop, 16:9 full width on phones). The `kitchen` photo also sits beside the service menu on the home page.

| Slot | Service | What to photograph (landscape, at least 1600px wide) |
|---|---|---|
| `hero` | Home page hero (behind the headline, under a navy mask) | The team at work in a bright, finished room, with calm space on the left for the text (landscape, at least 2400px wide) |
| `home` | Home deep clean | A crew member machine-scrubbing or vacuuming a living room |
| `move` | Move-in & move-out | Inside an empty cupboard or kitchen being wiped down |
| `kitchen` | Kitchen deep clean | A hob, chimney and counter right after a clean |
| `bathroom` | Bathroom deep clean | Tiles and taps being scrubbed, or the result |
| `sofa` | Sofa & upholstery | A sofa being shampooed by machine |
| `carpet` | Carpet, mattress & curtains | A carpet or mattress being extracted or vacuumed |
| `floor` | Floor & marble polishing | A marble floor mid-polish, dull next to shiny |
| `water-tank` | Water tank cleaning | A tank opened up and scrubbed, on a rooftop |
| `windows` | Windows, glass & balcony | Glass being cleaned from inside, or a cleaned balcony (never a window cleaned from outside) |
| `pest` | Pest control | A technician in kit treating a kitchen or drain |
| `office` | Office & commercial | An office after a clean, or the crew at work in one |
| `restaurant` | Restaurant & commercial kitchen | A hood or steel counter being degreased |

**How to swap a photo in:**
1. Save the photo over the stand-in in `src/assets/photos/`, keeping the slot's file name, e.g. `src/assets/photos/kitchen.jpg`. Landscape, at least 1920px wide. JPG straight from the phone is fine: the build resizes it and converts it to WebP.
2. In `src/config/media.ts`, update that slot's `alt` (and `position` if the subject sits off-centre).
3. Delete its `credit` line. The footer credit disappears by itself.

The stand-ins are kept in the repo, so the live site never loads photos from Wikimedia or Pexels.

## Video slots

Until its video is set, the home page leaves out its "See a deep clean" section.

| Slot | Where it shows | What to film |
|---|---|---|
| `home-video` | Home page, "See a deep clean" | A whole home deep clean, start to finish |

**What to film:** 20 to 40 seconds, landscape (16:9), MP4 (H.264), under 15 MB. No sound is needed. Show the work, not faces, unless the people in it agree.

**How to add a video:**
1. Save it in `public/videos/`, e.g. `public/videos/deep-clean.mp4`.
2. In `src/config/media.ts`, set that slot's `src` to `/videos/deep-clean.mp4`.
3. Replace its `poster` with a frame from the video (saved in `src/assets/photos/` and imported in `media.ts`) and delete the poster's `credit`.

The video shows with controls, never autoplays, and only loads when someone presses play.

## Worth collecting next

- Before and after pairs: they could become their own section later.
- Windows, bathrooms and water tanks: these services have no picture yet.
