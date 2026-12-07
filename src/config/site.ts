// Every business fact the site shows lives here, so it only changes in one place.
// TODO: replace every value marked TODO with S.G Shine and Shield's real details before launch.

export const site = {
  /** The full brand name, for titles, the footer and anywhere it is said once. */
  name: 'S.G Shine and Shield Cleaning Service',
  /** The short name, as in the logo: greetings, labels and tight spaces. */
  shortName: 'S.G Shine & Shield',
  description:
    'Deep cleaning and pest control for homes, offices and kitchens in Noida, Greater Noida and Indirapuram: rooms, sofas, floors, windows and water tanks. Book on WhatsApp.',

  phoneDisplay: '+91 95602 57792',
  phoneDial: '+919560257792',

  // WhatsApp: the same number as the phone, digits only with the country code (wa.me format).
  whatsapp: '919560257792',

  // TODO: real email address.
  email: 'hello@example.com',

  // Typical for cleaning services in Delhi NCR; change it to the business's own hours.
  hours: 'Every day, 9am to 7pm' as string | null,

  areas: ['Noida', 'Greater Noida', 'Indirapuram'],
} as const;

export type ServiceId =
  | 'home'
  | 'move'
  | 'kitchen'
  | 'bathroom'
  | 'sofa'
  | 'carpet'
  | 'floor'
  | 'windows'
  | 'water-tank'
  | 'office'
  | 'restaurant'
  | 'pest';

export type ServiceGroup = 'whole-home' | 'rooms' | 'specialist' | 'pest' | 'business';

export const groups: { id: ServiceGroup; name: string; line: string }[] = [
  { id: 'whole-home', name: 'Whole home', line: 'Every room in one visit' },
  { id: 'rooms', name: 'Rooms and fabrics', line: 'One room or one kind of furniture, done in depth' },
  { id: 'specialist', name: 'Floors, glass and tanks', line: 'Work that needs its own machines' },
  { id: 'pest', name: 'Pest control', line: 'Cockroaches, ants, mosquitoes, bed bugs and rodents' },
  { id: 'business', name: 'For businesses', line: 'A one-off deep clean, or weekly and monthly visits on contract' },
];

export interface Service {
  id: ServiceId;
  name: string;
  group: ServiceGroup;
  audience: 'homes' | 'businesses';
  line: string;
  forWhom: string;
  included: string[];
}

export const services: Service[] = [
  {
    id: 'home',
    name: 'Home deep clean',
    group: 'whole-home',
    audience: 'homes',
    line: 'Every room, top to bottom, including the corners a weekly clean skips.',
    forWhom: 'Before a festival or guests, or the clean the weekly help doesn’t cover. 1BHK to villas.',
    included: [
      'Ceilings and walls dusted, cobwebs removed',
      'Fans, lights and switchboards wiped',
      'Doors, door frames and handles cleaned',
      'Windows, glass and grilles cleaned from inside',
      'Wardrobes and cabinets wiped outside (inside when empty)',
      'Furniture dusted and wiped',
      'Floors machine-scrubbed and mopped, skirting cleaned',
      'Balcony swept, scrubbed and railings wiped',
      'Kitchen and bathrooms included',
    ],
  },
  {
    id: 'move',
    name: 'Move-in & move-out',
    group: 'whole-home',
    audience: 'homes',
    line: 'An empty flat cleaned inside every cupboard, before the keys change hands.',
    forWhom: 'Moving in or out, handing a rental back, or after painting, renovation or construction.',
    included: [
      'Every room cleaned top to bottom while it’s empty',
      'Inside every wardrobe, cabinet, drawer and shelf',
      'Paint, cement and plaster marks lifted from floors, glass and fittings',
      'Construction dust cleared from ledges, grilles, fans and lights',
      'Kitchen and bathrooms deep cleaned',
      'Window frames, tracks and grilles cleaned',
      'Floors machine-scrubbed and mopped',
      'Balcony and utility area scrubbed',
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen deep clean',
    group: 'rooms',
    audience: 'homes',
    line: 'Grease off the chimney, the hob and every cabinet door.',
    forWhom: 'Kitchens with built-up grease, oil and smoke stains.',
    included: [
      'Chimney cleaned outside, filters soaked and degreased',
      'Gas stove, hob and burners degreased',
      'Oven and microwave cleaned inside and out',
      'Fridge cleaned inside and out (emptied before we arrive)',
      'Cabinets and drawers wiped outside (inside when empty)',
      'Countertop, tiles and backsplash degreased',
      'Sink and taps descaled, drain cleared of surface buildup',
      'Exhaust fan, lights and switchboards cleaned',
      'Floor scrubbed and mopped',
    ],
  },
  {
    id: 'bathroom',
    name: 'Bathroom deep clean',
    group: 'rooms',
    audience: 'homes',
    line: 'Scale off the taps, tiles back to their colour.',
    forWhom: 'Bathrooms with hard-water stains, yellowed grout or soap scum.',
    included: [
      'Toilet and commode scrubbed inside and out',
      'Washbasin, taps and shower fittings descaled',
      'Wall and floor tiles scrubbed, grout cleaned',
      'Hard-water marks and soap scum removed',
      'Shower glass, partitions and mirrors cleaned',
      'Bathtub cleaned, where there is one',
      'Exhaust fan and geyser wiped outside',
      'Floor traps and drains cleared of surface buildup',
    ],
  },
  {
    id: 'sofa',
    name: 'Sofa & upholstery',
    group: 'rooms',
    audience: 'homes',
    line: 'Fabric and leather cleaned where they’re used every day.',
    forWhom: 'Homes with children or pets, or after a spill or a season of use.',
    included: [
      'Fabric sofas vacuumed and shampooed',
      'Leather sofas cleaned and conditioned',
      'Recliners and sofa-cum-beds',
      'Dining chairs and office chairs',
      'Cushions and headboards',
      'Spot treatment of stains',
      'Pet hair lifted from fabric',
    ],
  },
  {
    id: 'carpet',
    name: 'Carpet, mattress & curtains',
    group: 'rooms',
    audience: 'homes',
    line: 'The fabrics you sleep on, walk on and draw every day.',
    forWhom: 'Before winter, or when dust has built up in the fabric.',
    included: [
      'Carpets and rugs vacuumed and shampooed',
      'Mattresses vacuumed and shampooed, both sides',
      'Curtains vacuumed and cleaned on the rod',
      'Blinds wiped slat by slat',
      'Spot treatment of stains',
    ],
  },
  {
    id: 'floor',
    name: 'Floor & marble polishing',
    group: 'specialist',
    audience: 'homes',
    line: 'Dull stone and wood brought back to a shine with polishing machines.',
    forWhom: 'Marble or granite that has gone dull, scratched wooden floors, or stained grout.',
    included: [
      'Marble floors ground, polished and buffed',
      'Granite floors polished',
      'Wooden floors cleaned and polished',
      'Tile floors machine-scrubbed',
      'Grout cleaned and restored',
      'Stains lifted from stone where possible',
    ],
  },

  {
    id: 'water-tank',
    name: 'Water tank cleaning',
    group: 'specialist',
    audience: 'homes',
    line: 'Overhead and underground tanks emptied, scrubbed and refilled.',
    forWhom: 'Houses, building societies and businesses with their own water storage.',
    included: [
      'Overhead tanks, plastic or concrete',
      'Underground tanks and sumps',
      'Tank drained and sludge removed',
      'Walls and floor of the tank scrubbed',
      'Rinsed clean before refilling',
      'Lid and surrounding area cleaned',
    ],
  },  {
    id: 'windows',
    name: 'Windows, glass & balcony',
    group: 'specialist',
    audience: 'homes',
    line: 'Glass, frames and railings, the parts of a home that face the weather.',
    forWhom: 'From inside and from the balcony only. We don’t clean the outside of windows that would mean leaning out, ladders or ropes: it isn’t safe.',
    included: [
      'Window glass cleaned from inside, and outside only where it’s reachable from inside or a balcony',
      'Window frames and sliding tracks cleaned',
      'Mosquito mesh removed where possible and washed',
      'Grilles and balcony railings scrubbed',
      'Balcony floor and walls pressure-washed',
      'Glass doors and partitions cleaned',
    ],
  },
  {
    id: 'pest',
    name: 'Pest control',
    group: 'pest',
    audience: 'homes',
    line: 'Cockroaches, ants, mosquitoes, bed bugs and rodents, treated where they hide.',
    forWhom: 'Homes, offices, shops and kitchens. On its own, or after a deep clean.',
    included: [
      'An inspection first, to find where the pests come from',
      'Cockroach and ant treatment in the kitchen, bathrooms and drains',
      'Mosquito treatment for corners, balconies and stagnant spots',
      'Bed bug treatment for beds, mattresses and sofas',
      'Rodent control around entry points',
      'Advice on keeping them out after the visit',
    ],
  },
  {
    id: 'office',
    name: 'Office & commercial',
    group: 'business',
    audience: 'businesses',
    line: 'Offices, shops, clinics and schools cleaned around your working hours.',
    forWhom: 'Showrooms and coaching centres too, cleaned before you open or after you close.',
    included: [
      'Desks, workstations and chairs wiped',
      'Conference rooms and reception cleaned',
      'Glass partitions, doors and windows cleaned from inside',
      'Floors machine-scrubbed and mopped',
      'Office carpets and chairs shampooed',
      'Washrooms deep cleaned',
      'Pantry and cafeteria counters, sink and appliances outside',
      'Fans, lights and switchboards wiped',
      'Shelves, cabinets and display areas dusted',
    ],
  },
  {
    id: 'restaurant',
    name: 'Restaurant & commercial kitchen',
    group: 'business',
    audience: 'businesses',
    line: 'Grease cleared from hoods, equipment and floors, outside service hours.',
    forWhom: 'Restaurants, cafés, cloud kitchens, canteens and hotel kitchens.',
    included: [
      'Exhaust hoods and filters degreased',
      'Cooking ranges, tandoor surrounds and fryers cleaned outside',
      'Steel counters, shelves and sinks degreased',
      'Wall tiles and backsplash scrubbed',
      'Floors and floor drains scrubbed',
      'Dining area tables, chairs and floors cleaned',
      'Washrooms deep cleaned',
    ],
  },
];

/** A customer review, word for word, with the customer's permission. */
export interface Review {
  quote: string;
  /** As the customer agreed to be named, e.g. "Asha V." */
  name: string;
  /** Where they are, e.g. "Sector 62, Noida" */
  place: string;
  /** Which service it was for, from the list above. */
  service?: string;
}

/**
 * Real reviews only. The home page's "What customers say" section stays hidden while this is empty.
 * TODO: add reviews from WhatsApp or Google once customers agree to be quoted.
 */
export const reviews: Review[] = [];

export const telHref = `tel:${site.phoneDial}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
