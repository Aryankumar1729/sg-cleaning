// Every business fact the site shows lives here, so it only changes in one place.
// TODO: replace every value marked TODO with SG Cleaning's real details before launch.

import type { PhotoSlot, VideoSlot } from './media';

export const site = {
  name: 'SG Cleaning',
  description:
    'Deep cleaning for homes, offices and kitchens in Noida, Greater Noida and Indirapuram: rooms, sofas, floors, windows and water tanks. Book on WhatsApp.',

  // TODO: real phone number, as shown to visitors and as dialled (digits with country code).
  phoneDisplay: '+91 00000 00000',
  phoneDial: '+910000000000',

  // TODO: real WhatsApp number: country code then number, digits only (wa.me format).
  whatsapp: '910000000000',

  // TODO: real email address.
  email: 'hello@example.com',

  // TODO: real hours, e.g. 'Every day, 8am to 8pm'. While null, the site shows a blank to fill.
  hours: null as string | null,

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
  | 'restaurant';

export type ServiceGroup = 'whole-home' | 'rooms' | 'specialist' | 'business';

export const groups: { id: ServiceGroup; name: string; line: string }[] = [
  { id: 'whole-home', name: 'Whole home', line: 'Every room in one visit.' },
  { id: 'rooms', name: 'Rooms and fabrics', line: 'One room or one kind of furniture, done in depth.' },
  { id: 'specialist', name: 'Floors, glass and tanks', line: 'Work that needs its own machines.' },
  { id: 'business', name: 'For businesses', line: 'Offices, shops, clinics, schools and kitchens.' },
];

export interface Service {
  id: ServiceId;
  name: string;
  group: ServiceGroup;
  audience: 'homes' | 'businesses';
  line: string;
  forWhom: string;
  included: string[];
  /** A stand-in photo slot or a video slot from src/config/media.ts. */
  media?: { photo: PhotoSlot } | { video: VideoSlot };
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
    media: { video: 'home' },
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
    media: { photo: 'kitchen' },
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
    media: { photo: 'sofa' },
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
    media: { video: 'floor' },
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
    forWhom: 'After the dust and monsoon seasons, or for glass a weekly clean can’t reach.',
    included: [
      'Window glass cleaned inside, and outside where it can be reached safely',
      'Window frames and sliding tracks cleaned',
      'Mosquito mesh removed where possible and washed',
      'Grilles and balcony railings scrubbed',
      'Balcony floor and walls pressure-washed',
      'Glass doors and partitions cleaned',
    ],
  },
  {
    id: 'office',
    name: 'Office & commercial',
    group: 'business',
    audience: 'businesses',
    line: 'Offices, shops, clinics and schools cleaned around your working hours.',
    forWhom: 'Offices, shops, showrooms, clinics and schools. Once, or weekly or monthly on contract.',
    included: [
      'Desks, workstations and chairs wiped',
      'Conference rooms and reception cleaned',
      'Glass partitions, doors and windows cleaned',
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

export const telHref = `tel:${site.phoneDial}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
