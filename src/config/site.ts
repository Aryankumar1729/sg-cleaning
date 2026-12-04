// Every business fact the site shows lives here, so it only changes in one place.
// TODO: replace every value marked TODO with SG Cleaning's real details before launch.

export const site = {
  name: 'SG Cleaning',
  description:
    'Deep cleaning for homes and offices in Noida, Greater Noida and Indirapuram. Book on WhatsApp.',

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

export type ServiceId = 'home' | 'kitchen-bathroom' | 'fabric' | 'office';

export interface Service {
  id: ServiceId;
  name: string;
  audience: 'homes' | 'businesses';
  line: string;
  forWhom: string;
  included: string[];
}

export const services: Service[] = [
  {
    id: 'home',
    name: 'Home deep clean',
    audience: 'homes',
    line: 'Every room, top to bottom, including the corners a weekly clean skips.',
    forWhom: 'Moving in or out, before a festival or guests, or the clean the weekly help doesn’t cover.',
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
    id: 'kitchen-bathroom',
    name: 'Kitchen & bathroom',
    audience: 'homes',
    line: 'Grease off the kitchen, scale off the taps, tiles back to their colour.',
    forWhom: 'Kitchens with built-up grease, bathrooms with hard-water stains.',
    included: [
      'Hob and countertop degreased',
      'Chimney and exhaust fan cleaned outside',
      'Kitchen cabinets wiped outside (inside when empty)',
      'Sink, taps, toilet and washbasin descaled',
      'Tiles and grout scrubbed',
      'Fridge, microwave and appliances wiped outside',
      'Shower glass and mirrors cleaned',
      'Geyser and exhaust fan wiped outside',
      'Floors scrubbed, drains cleared of surface buildup',
    ],
  },
  {
    id: 'fabric',
    name: 'Sofa, carpet & mattress',
    audience: 'homes',
    line: 'Fabric cleaned where it’s used every day.',
    forWhom: 'Homes with children or pets, or after a spill or a season of use.',
    included: [
      'Sofas and fabric chairs vacuumed and shampooed',
      'Carpets and rugs vacuumed and shampooed',
      'Mattresses vacuumed and shampooed, both sides',
      'Spot treatment of stains',
      'Dining chair cushions cleaned',
    ],
  },
  {
    id: 'office',
    name: 'Office & commercial',
    audience: 'businesses',
    line: 'Offices and shops cleaned around your working hours.',
    forWhom: 'Offices and shops, cleaned outside working hours where possible.',
    included: [
      'Desks, workstations and chairs wiped',
      'Glass partitions, doors and windows cleaned',
      'Floors machine-scrubbed and mopped',
      'Washrooms deep cleaned',
      'Pantry counters, sink and appliances outside',
      'Fans, lights and switchboards wiped',
      'Shelves, cabinets and reception dusted',
    ],
  },
];

export const telHref = `tel:${site.phoneDial}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
