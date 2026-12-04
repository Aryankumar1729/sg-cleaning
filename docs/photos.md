# Photos and videos

Until real ones are added, the site shows free-licence stand-in photos from Wikimedia Commons, credited in the footer. Photos and videos of S.G Shine and Shield's own work are the single biggest improvement the site can get.

Every stand-in and video slot is set in one file: `src/config/media.ts`.

## Photo slots

| Slot | Where it shows | What to photograph | Shape |
|---|---|---|---|
| `hero` | Home page, behind the headline, full width | Your team at work in a bright room, in daylight, with the work on the right and calm space on the left for the headline | Landscape, at least 2400px wide |
| `kit` | Home page, stage 3 "We bring everything" | Your team with its machines at a job (from behind or side-on, no faces needed) | 4:3 landscape |
| `kitchen` | Services, Kitchen deep clean | A hob, chimney and counter right after a clean | 16:9 landscape |
| `sofa` | Services, Sofa & upholstery | A sofa just shampooed, or the machine at work on it | 16:9 landscape |

**How to swap a photo in:**
1. Save the file in `public/photos/`, e.g. `public/photos/kitchen.jpg`.
2. In `src/config/media.ts`, set that slot's `src` to `/photos/kitchen.jpg`, and update `width`, `height` and `alt`.
3. Delete its `credit` line. The footer credit disappears by itself.

## Video slots

Each slot shows a stand-in poster and "Video coming soon" until its video is set.

| Slot | Where it shows | What to film |
|---|---|---|
| `home-video` | Home page, "See a deep clean" | A whole home deep clean, start to finish |
| `home` | Services, Home deep clean | Ceilings, fans, floors being machine-scrubbed |
| `floor` | Services, Floor & marble polishing | A marble floor being polished, dull to shiny |

**What to film:** 20 to 40 seconds, landscape (16:9), MP4 (H.264), under 15 MB. No sound is needed. Show the work, not faces, unless the people in it agree.

**How to add a video:**
1. Save it in `public/videos/`, e.g. `public/videos/floor.mp4`.
2. In `src/config/media.ts`, set that slot's `src` to `/videos/floor.mp4`.
3. Replace its `poster` with a frame from the video (saved in `public/photos/`) and delete the poster's `credit`.

The video shows with controls, never autoplays, and only loads when someone presses play.

## Worth collecting next

- Before and after pairs: they could become their own section later.
- Windows, bathrooms and water tanks: these services have no picture yet.
