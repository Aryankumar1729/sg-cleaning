# SG Cleaning: pages and content

Three pages. Every fact comes from [brief.md](brief.md). The copy below is a draft for you to change: edit the wording freely, but don't add facts that aren't in the brief.

**Nav (every page):** SG Cleaning (home) · Services · Contact · **Book a clean** (button, goes to the booking form)

**Footer (every page):** SG Cleaning · the three areas · phone · WhatsApp · email · hours

---

## 1. Home (`/`)

### Hero
- **Headline:** Deep cleaning, booked on WhatsApp (no final period on headlines)
- **Line under it:** A trained, verified team arrives with its own equipment. Same-day and next-day slots available.
- **Actions:** **Book a clean** (form) · Message on WhatsApp
- **Picture:** one large photo slot (a finished room, or before/after). A stand-in until the real photo arrives.

### Services
The four services as rows, each with one line and a "Book this" link that opens the form with that service already selected:

- **Home deep clean:** Every room, top to bottom, including the corners a weekly clean skips.
- **Kitchen & bathroom:** Grease off the kitchen, scale off the taps, and tiles back to their colour.
- **Sofa, carpet & mattress:** Fabric cleaned where it's used every day.
- **Office & commercial:** Offices and shops cleaned around your working hours.

Link: See what each service includes → `/services`

### Why SG Cleaning
The four strengths, set as short statements (not icons in circles):

- **Trained, verified staff.** The people in your home are trained for the job and checked before they join.
- **We bring everything.** Our own equipment and products, so there's nothing to arrange.
- **Same day or next day.** Same-day and next-day slots available.
- **Missed a spot? We come back.** If something wasn't done right, we re-clean it free.

### Where we work
Noida · Greater Noida · Indirapuram. Only these three areas for now.

### Closing booking band
- **Line:** Tell us what needs cleaning, and we'll reply with a time and a quote.
- **Actions:** Book a clean · Call · WhatsApp

---

## 2. Services (`/services`)

**Headline:** Deep cleaning, room by room **Lead:** We quote after a quick message, with the exact scope spelled out. No prices.

**Jump list** under the headline: the four groups, each with links to its services.

Then one chapter per group (heading and one line), and one section per service: who it's for · **Get a quote on WhatsApp** (pre-filled with the service name) · photo or video slot where listed · what's included

The lists below mirror `src/config/site.ts`, which is the source the site reads. Change them there.

### Whole home

Every room in one visit

#### Home deep clean (`#home`)

Every room, top to bottom, including the corners a weekly clean skips.

**For:** Before a festival or guests, or the clean the weekly help doesn’t cover. 1BHK to villas.

**Media:** video slot `home`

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

**Media:** video slot `floor`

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

- Window glass cleaned inside, and outside where it can be reached safely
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
- Glass partitions, doors and windows cleaned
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

**Closing band:** Not sure which one you need? Describe the space on WhatsApp and we'll suggest the right clean. Businesses can book weekly or monthly visits on contract.

---

## 3. Contact (`/contact`)

**Headline:** Book a clean

### Booking form
| Field | Type | Required |
|---|---|---|
| Name | text | yes |
| Phone | phone number | yes |
| Area | choice: Noida / Greater Noida / Indirapuram / Other | yes |
| Service | choice: the four services | yes |
| Preferred date | date | no |
| Notes | text, e.g. "2BHK, kitchen is the priority" | no |

- **Button:** Send on WhatsApp
- **Note under the button:** This opens WhatsApp with your details filled in. Press send there and we'll reply with a time and a quote.

### Other ways
- **WhatsApp:** chat directly (number TODO).
- **Call:** (number TODO).
- **Email:** (TODO).
- **Hours:** (TODO).

### Areas
Noida · Greater Noida · Indirapuram

---

## Decisions (from your review)

- **Services widened (4 Dec 2026):** eleven services in four groups. Confirmed offered: move-in and move-out (and after renovation), floor and marble polishing, windows, glass and balcony, water tanks, curtains, blinds and chairs, chimney and appliances, restaurants, clinics, schools, shops and contracts. Not offered, so never on the site: sanitisation or disinfection, mould, odour treatment.
- **Unslop polish (4 Dec 2026):** no final period on headlines, captions or short lines; the scope note appears once, in the services lead; checklist row spacing stays at 24px, because tighter rows put two short services on one screen, over Hallmark’s 80-word budget.
- **Home page:** the "Room by room" tabs list every service by name, linking to its section; a "See a deep clean" section holds the home video slot.
- **"What's included" lists:** confirmed, and expanded with what other deep-cleaning sites typically include.
- **Areas:** only Noida, Greater Noida and Indirapuram for now; more later.
- **Timing line:** "Same-day and next-day slots available."
