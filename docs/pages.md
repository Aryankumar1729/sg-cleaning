# S.G Shine & Shield: pages and content

Four pages. Every fact comes from [brief.md](brief.md). The copy below is a draft for you to change: edit the wording freely, but don't add facts that aren't in the brief.

**Nav (every page):**
- Logo and name (home link).
- Services and For businesses (`/business`). The current page is underlined.
- The phone number on wide screens, and **Book a clean** (button, goes to the booking form on the contact page; no separate Contact link, since both went to the same page).
- On phones and tablets the links and the phone number sit behind a menu button; Escape closes it.

**Footer (every page):** logo, full name and a short line about the business · Quick links (Home, Services, For businesses, Book a clean) · Our services (Home deep clean, Kitchen deep clean, Bathroom deep clean, Sofa & upholstery, Pest control, Office & commercial) · Contact us (areas, email, phone, hours, **Call now** and **WhatsApp**) · copyright and photo credits. Social media icons go here once the business has accounts to link.

**Quick contact (every page):** round WhatsApp and Call buttons in the bottom-right corner. They hide while the home hero, the quote builder's Send button, a form's send button or the footer's Call now and WhatsApp buttons are on screen.

**Footer (every page):** S.G Shine & Shield · the three areas · phone · WhatsApp · email · hours

---

## 1. Home (`/`)

### Hero: a photo under a navy mask
- **Background:** a full-width photo (stand-in: a cleaner at work in a bright living room, mirrored so she stands right of the text), under the logo's navy: nearly solid behind the text, thinning toward the right so the room shows through.
- **Headline:** Deep cleaning and pest control, booked on WhatsApp
- **Line under it:** Homes and businesses across Noida, Greater Noida and Indirapuram.
- **Actions:** **Get a quote** (jumps to the quote builder) · Call +91 95602 57792
- **Three promises:** same-day and next-day slots, we bring everything, free re-clean.

### Book a clean (the short form)
A white bar lifted over the hero's bottom edge: Name, Phone, Service, Area and **Send on WhatsApp**. It sends the same booking message as the contact page's form. On phones the fields stack.

### Get a quote in one message (the quote builder)
- **Ticks:** every service as a chip, under "Cleaning for homes", "Pest control" and "For businesses". Ticking one adds it to the message.
- **Message card:** a WhatsApp-style bubble that writes itself ("Hello S.G Shine & Shield, I’d like a quote for: …"), an optional Area choice, and **Send on WhatsApp**.
- **Without JavaScript:** the ticks are hidden and Send asks for a deep clean in general.

### Why S.G Shine & Shield
One slim row of four, text only, split by hairlines: trained, verified staff · we bring everything · same-day and next-day slots · free re-clean.

### Eleven kinds of deep clean
The groups as rows split by hairlines, each listing its services as links to their rows on `/services`, with the kitchen photo beside them. The Pest control card lists what it treats (cockroaches, ants, mosquitoes, bed bugs, rodents) instead of repeating its name. Link: See every checklist.

### How a booking works
Four steps, each under a large number and a rule (no photos): tell us what needs cleaning · get a time and a quote · the team arrives with everything · missed a spot? we come back. Link: Book a clean.

### See a deep clean
Shown only once the home video is set in `src/config/media.ts`; left out until then.

### Where we work
The three areas (Noida, Greater Noida, Indirapuram) in one row split by hairlines and the hours ("ask on WhatsApp" until set).

### One team for cleaning and pest control
A slim tinted band: the round badge, small, beside one line (homes, sofas, tanks, offices and pests, all booked with one message).

### What customers say
Shown only once real reviews are added to `reviews` in `src/config/site.ts` (quote, name, area, optional service). Left out until then: no reviews are invented.

### Questions, answered
Eight questions as hairline rows that open in place (areas, how soon, pricing, what to provide, missed spots, windows from outside, what pest control covers, offices and restaurants), with FAQ schema for search engines. Answers use only facts already on the site.

### Closing band
- **Line:** Missed a spot? We come back and re-clean it, free
- **Actions:** Book a clean · Call us

---

## 2. Services (`/services`)

**Headline:** Deep cleaning, room by room **Lead:** We quote after a quick message, with the exact scope spelled out. No prices.

**Group filter** under the headline: All · the four groups. With JavaScript it shows one group; without, it jumps to it.

Then one block per group (heading and one line) holding a row per service, split by hairlines: its photo, name, then one line and who it's for, then **Get a quote on WhatsApp** (pre-filled with the service name), with **What’s included** under the text opening to the checklist in two columns. A link to `/services#<service>` opens that card's checklist.

The lists below mirror `src/config/site.ts`, which is the source the site reads. Change them there.

### Whole home

Every room in one visit

#### Home deep clean (`#home`)

Every room, top to bottom, including the corners a weekly clean skips.

**For:** Before a festival or guests, or the clean the weekly help doesn’t cover. 1BHK to villas.

**Media:** photo slot `home`

- Ceilings and walls dusted, cobwebs removed
- Fans, lights and switchboards wiped
- Doors, door frames and handles cleaned
- Windows, glass and grilles cleaned from inside
- Wardrobes and cabinets wiped outside (inside when empty)
- Furniture dusted and wiped
- Floors machine-scrubbed and mopped, skirting cleaned
- Balcony swept, scrubbed and railings wiped
- Kitchen and bathrooms included

#### Move-in & move-out (`#move`)

An empty flat cleaned inside every cupboard, before the keys change hands.

**For:** Moving in or out, handing a rental back, or after painting, renovation or construction.

- Every room cleaned top to bottom while it’s empty
- Inside every wardrobe, cabinet, drawer and shelf
- Paint, cement and plaster marks lifted from floors, glass and fittings
- Construction dust cleared from ledges, grilles, fans and lights
- Kitchen and bathrooms deep cleaned
- Window frames, tracks and grilles cleaned
- Floors machine-scrubbed and mopped
- Balcony and utility area scrubbed

### Rooms and fabrics

One room or one kind of furniture, done in depth

#### Kitchen deep clean (`#kitchen`)

Grease off the chimney, the hob and every cabinet door.

**For:** Kitchens with built-up grease, oil and smoke stains.

**Media:** photo slot `kitchen`

- Chimney cleaned outside, filters soaked and degreased
- Gas stove, hob and burners degreased
- Oven and microwave cleaned inside and out
- Fridge cleaned inside and out (emptied before we arrive)
- Cabinets and drawers wiped outside (inside when empty)
- Countertop, tiles and backsplash degreased
- Sink and taps descaled, drain cleared of surface buildup
- Exhaust fan, lights and switchboards cleaned
- Floor scrubbed and mopped

#### Bathroom deep clean (`#bathroom`)

Scale off the taps, tiles back to their colour.

**For:** Bathrooms with hard-water stains, yellowed grout or soap scum.

- Toilet and commode scrubbed inside and out
- Washbasin, taps and shower fittings descaled
- Wall and floor tiles scrubbed, grout cleaned
- Hard-water marks and soap scum removed
- Shower glass, partitions and mirrors cleaned
- Bathtub cleaned, where there is one
- Exhaust fan and geyser wiped outside
- Floor traps and drains cleared of surface buildup

#### Sofa & upholstery (`#sofa`)

Fabric and leather cleaned where they’re used every day.

**For:** Homes with children or pets, or after a spill or a season of use.

**Media:** photo slot `sofa`

- Fabric sofas vacuumed and shampooed
- Leather sofas cleaned and conditioned
- Recliners and sofa-cum-beds
- Dining chairs and office chairs
- Cushions and headboards
- Spot treatment of stains
- Pet hair lifted from fabric

#### Carpet, mattress & curtains (`#carpet`)

The fabrics you sleep on, walk on and draw every day.

**For:** Before winter, or when dust has built up in the fabric.

- Carpets and rugs vacuumed and shampooed
- Mattresses vacuumed and shampooed, both sides
- Curtains vacuumed and cleaned on the rod
- Blinds wiped slat by slat
- Spot treatment of stains

### Floors, glass and tanks

Work that needs its own machines

#### Floor & marble polishing (`#floor`)

Dull stone and wood brought back to a shine with polishing machines.

**For:** Marble or granite that has gone dull, scratched wooden floors, or stained grout.

**Media:** photo slot `floor`

- Marble floors ground, polished and buffed
- Granite floors polished
- Wooden floors cleaned and polished
- Tile floors machine-scrubbed
- Grout cleaned and restored
- Stains lifted from stone where possible

#### Water tank cleaning (`#water-tank`)

Overhead and underground tanks emptied, scrubbed and refilled.

**For:** Houses, building societies and businesses with their own water storage.

- Overhead tanks, plastic or concrete
- Underground tanks and sumps
- Tank drained and sludge removed
- Walls and floor of the tank scrubbed
- Rinsed clean before refilling
- Lid and surrounding area cleaned

#### Windows, glass & balcony (`#windows`)

Glass, frames and railings, the parts of a home that face the weather.

**For:** After the dust and monsoon seasons, or for glass a weekly clean can’t reach.

- Window glass cleaned from inside, and outside only where it’s reachable from inside or a balcony
- Window frames and sliding tracks cleaned
- Mosquito mesh removed where possible and washed
- Grilles and balcony railings scrubbed
- Balcony floor and walls pressure-washed
- Glass doors and partitions cleaned

### For businesses

Offices, shops, clinics, schools and kitchens

#### Office & commercial (`#office`)

Offices, shops, clinics and schools cleaned around your working hours.

**For:** Offices, shops, showrooms, clinics and schools. Once, or weekly or monthly on contract.

- Desks, workstations and chairs wiped
- Conference rooms and reception cleaned
- Glass partitions, doors and windows cleaned from inside
- Floors machine-scrubbed and mopped
- Office carpets and chairs shampooed
- Washrooms deep cleaned
- Pantry and cafeteria counters, sink and appliances outside
- Fans, lights and switchboards wiped
- Shelves, cabinets and display areas dusted

#### Restaurant & commercial kitchen (`#restaurant`)

Grease cleared from hoods, equipment and floors, outside service hours.

**For:** Restaurants, cafés, cloud kitchens, canteens and hotel kitchens.

- Exhaust hoods and filters degreased
- Cooking ranges, tandoor surrounds and fryers cleaned outside
- Steel counters, shelves and sinks degreased
- Wall tiles and backsplash scrubbed
- Floors and floor drains scrubbed
- Dining area tables, chairs and floors cleaned
- Washrooms deep cleaned

**Closing band:** Not sure which one you need? Describe the space on WhatsApp and we'll suggest the right clean.

---

## 3. Contact (`/contact`)

**Headline:** Book a clean **Lead:** Same-day and next-day slots. We reply with a time and a quote.

Two cards side by side: the booking form, and the other ways to reach us, each with an icon.

### Booking form
| Field | Type | Required |
|---|---|---|
| Name | text | yes |
| Phone | phone number | yes |
| Area | choice: Noida / Greater Noida / Indirapuram / Other | yes |
| Service | choice: every service, grouped for homes and businesses | yes |
| Preferred date | date | no |
| Notes | text, e.g. "2BHK, kitchen is the priority" | no |

- **Button:** Send on WhatsApp
- **Note under the button:** This opens WhatsApp with your details filled in. Press send there and we'll reply with a time and a quote.

### Other ways
- **WhatsApp:** chat directly (number TODO).
- **Call:** (number TODO).
- **Email:** (TODO).
- **Hours:** Every day, 9am to 7pm (typical for Delhi NCR cleaning services; change to the real hours).

### Areas
Noida · Greater Noida · Indirapuram

---

## Decisions (from your review)

- **Services widened (4 Dec 2026):** eleven services in four groups. Confirmed offered: move-in and move-out (and after renovation), floor and marble polishing, windows, glass and balcony, water tanks, curtains, blinds and chairs, chimney and appliances, restaurants, clinics, schools, shops and contracts. Not offered, so never on the site: sanitisation or disinfection, mould, odour treatment.
- **Outside windows (7 Dec 2026):** glass is cleaned from inside and from balconies only. The site says plainly that the team doesn't clean outside windows that would mean leaning out, ladders or ropes, because of the risk.
- **Unslop polish (4 Dec 2026):** no final period on headlines, captions or short lines; the scope note appears once, in the services lead; checklist row spacing stays at 24px, because tighter rows put two short services on one screen, over Hallmark’s 80-word budget.
- **Name (7 Dec 2026):** the business is called S.G Shine & Shield everywhere on the site, with no "Cleaning Service" after it.
- **Brand (7 Dec 2026):** the name is S.G Shine & Shield, phone and WhatsApp +91 95602 57792. The owner's logo and round badge are used; colours follow them (navy, royal blue, yellow). Pest control added as a service, with the checklist as drafted. Of three home layouts (photo, navy, badge) the owner chose navy, with a gradient. After the second design audit the owner approved a flat navy instead.
- **Fresh redesign (4 Dec 2026):** the editorial look was too heavy and too long. Now light Lexend headings, a mint and teal palette, a quote builder as the hero, and service cards whose checklists open on demand. Pages are about half as long.
- **"What's included" lists:** confirmed, and expanded with what other deep-cleaning sites typically include.
- **Areas:** only Noida, Greater Noida and Indirapuram for now; more later.
- **Timing line:** "Same-day and next-day slots available."

## For businesses (`/business`)

Built from what business clients ask before they will price a job (commercial quote forms ask for the business, the kind of space, its size and how often), using only facts already in the brief.

- **Head:** "Cleaning for offices, shops and kitchens", the kinds of space, and one-off or weekly and monthly visits on contract. Actions: **Get a business quote** (jumps to the form) and Call.
- **Terms row:** weekly or monthly on contract (or one-off); kitchens cleaned outside service hours; we bring everything; the hours and areas.
- **What we clean:** the Office & commercial and Restaurant & commercial kitchen rows, with photos, checklists and WhatsApp quote links.
- **How often:** one-off deep clean, weekly visits, monthly visits.
- **Get a business quote:** business name, your name, phone, area, kind of space, how often, size in sq ft (optional), notes (optional). Send opens WhatsApp with it all written out. Beside it: WhatsApp, call, hours and areas.

On `/services`, the "For businesses" group links here ("Contracts and business quotes"), and group links such as `/services#pest` now filter even when you are already on the page.
