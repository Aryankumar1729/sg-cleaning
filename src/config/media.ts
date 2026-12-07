// Stand-in photographs and video slots. Every stand-in is a free-licence photo from Wikimedia Commons
// (the home hero is from Pexels), kept in src/assets/photos so the site never loads them from another
// server, and credited in the footer. Swap them for S.G Shine & Shield's own photos and videos (see docs/photos.md).

import photoHero from '../assets/photos/hero.jpg';
import photoHome from '../assets/photos/home.jpg';
import photoMove from '../assets/photos/move.jpg';
import photoKitchen from '../assets/photos/kitchen.jpg';
import photoBathroom from '../assets/photos/bathroom.jpg';
import photoSofa from '../assets/photos/sofa.jpg';
import photoCarpet from '../assets/photos/carpet.jpg';
import photoFloor from '../assets/photos/floor.jpg';
import photoWaterTank from '../assets/photos/water-tank.jpg';
import photoWindows from '../assets/photos/windows.jpg';
import photoPest from '../assets/photos/pest.jpg';
import photoOffice from '../assets/photos/office.jpg';
import photoRestaurant from '../assets/photos/restaurant.jpg';

export interface Credit {
  author: string;
  href: string;
  license: string;
  /** Where the photo comes from, when it isn't Wikimedia Commons. */
  source?: 'Pexels';
}

export interface Picture {
  /** A photo kept in the repo (src/assets/photos), resized and converted to WebP by Astro at build time;
   *  or, for the video poster that isn't shown yet, a 1280px-wide Wikimedia address (see srcsetFor). */
  src: ImageMetadata | string;
  /** Only needed for an address; a photo in the repo knows its own size. */
  width?: number;
  height?: number;
  alt: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
  /** Present while this is a stand-in; remove it when the photo is S.G Shine & Shield's own. */
  credit?: Credit;
}

const commons = (file: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${file}`;

/** A srcset (960, 1280 and 1920 wide) for a Wikimedia thumbnail address; nothing for any other source. */
export function srcsetFor(p: Picture): string | undefined {
  const src = p.src;
  if (typeof src !== 'string' || !src.includes('/1280px-')) return undefined;
  return [960, 1280, 1920].map((w) => `${src.replace('/1280px-', `/${w}px-`)} ${w}w`).join(', ');
}

/** A picture loaded from an address, with its size given: the video poster. */
export interface RemotePicture extends Picture {
  src: string;
  width: number;
  height: number;
}

/** The home hero's background, plus one stand-in photo per service, keyed by the service id in src/config/site.ts. */
export type PhotoSlot =
  | 'hero'
  | 'home'
  | 'move'
  | 'kitchen'
  | 'bathroom'
  | 'sofa'
  | 'carpet'
  | 'floor'
  | 'water-tank'
  | 'windows'
  | 'pest'
  | 'office'
  | 'restaurant';

export const photos: Record<PhotoSlot, Picture> = {
  'hero': {
    src: photoHero,
    alt: '',
    position: '80% 35%',
    credit: { author: 'Tima Miroshnichenko', href: 'https://www.pexels.com/photo/group-of-people-cleaning-a-dining-room-6197108/', license: 'Pexels License', source: 'Pexels' },
  },
  'home': {
    src: photoHome,
    alt: 'Someone vacuuming a patterned rug in a bright living room',
    position: '55% 60%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg', license: 'CC BY 2.0' },
  },
  'move': {
    src: photoMove,
    alt: 'A cleaner in yellow gloves wiping the top of a kitchen cabinet',
    position: '50% 40%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Woman_cleaning_kitchen_cabinets_in_a_bright_home.jpg', license: 'CC BY 2.0' },
  },
  'kitchen': {
    src: photoKitchen,
    alt: 'Gloved hands spraying and wiping a kitchen counter',
    position: '60% 55%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Person_cleaning_a_wooden_countertop_in_a_bright_room_using_orange_cleaning_spray_and_wearing_rubber_gloves.jpg', license: 'CC BY 2.0' },
  },
  'bathroom': {
    src: photoBathroom,
    alt: 'A scrubbing machine deep cleaning a tiled bathroom floor',
    position: '45% 60%',
    credit: { author: 'Moritz Borkowski', href: 'https://commons.wikimedia.org/wiki/File:Grundreinigung-Fliesenboden.jpg', license: 'CC BY-SA 4.0' },
  },
  'sofa': {
    src: photoSofa,
    alt: 'A cleaner in yellow gloves wiping a coffee table in front of a sofa',
    position: '50% 50%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg', license: 'CC BY 2.0' },
  },
  'carpet': {
    src: photoCarpet,
    alt: 'A vacuum cleaner head running over a rug',
    position: '50% 60%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cleaning_the_floor_with_a_vacuum_cleaner_in_a_home_setting.jpg', license: 'CC BY 2.0' },
  },
  'floor': {
    src: photoFloor,
    alt: 'A worker polishing a glossy stone floor with a rotary machine',
    position: '65% 50%',
    credit: { author: 'Arayabee', href: 'https://commons.wikimedia.org/wiki/File:%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg', license: 'CC BY-SA 4.0' },
  },
  'water-tank': {
    src: photoWaterTank,
    alt: 'Water tanks on the rooftops of a row of city houses',
    position: '50% 30%',
    credit: { author: 'BohunkaNika', href: 'https://commons.wikimedia.org/wiki/File:Water_Tanks_on_the_Roof.jpg', license: 'CC BY-SA 4.0' },
  },
  'windows': {
    src: photoWindows,
    alt: 'A cleaner in gloves wiping a window from inside the room with a cloth and spray',
    position: '60% 40%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Middle-aged_woman_cleaning_a_window_with_a_cloth_and_spray_cleaner.jpg', license: 'CC BY 2.0' },
  },
  'pest': {
    src: photoPest,
    alt: 'A pest control technician in a respirator and gloves spraying treatment into a gap overhead',
    position: '35% 50%',
    credit: { author: 'Savannah Waters, U.S. Air Force', href: 'https://commons.wikimedia.org/wiki/File:A_day_in_the_life-_Pest_Management_Journeyman.jpeg', license: 'Public domain' },
  },
  'office': {
    src: photoOffice,
    alt: 'A bright, tidy office with a white desk and a plant',
    position: '50% 55%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Modern_office_space_closeup.jpg', license: 'CC BY 2.0' },
  },
  'restaurant': {
    src: photoRestaurant,
    alt: 'Kitchen staff at steel counters in a busy restaurant kitchen',
    position: '40% 50%',
    credit: { author: 'PattayaPatrol', href: 'https://commons.wikimedia.org/wiki/File:DZ6_0553_Busy_kitchen_staff_prepare_meals_behind_the_counter_as_a_customer_waits_and_watches.jpg', license: 'CC BY-SA 4.0' },
  },
};

export type VideoSlot = 'home-video';

export interface Video {
  /** Path to the real video, e.g. '/videos/home.mp4'. While null, the slot shows its poster and a "coming soon" line. */
  src: string | null;
  poster: RemotePicture;
  /** What the video shows, used as its accessible name. */
  label: string;
}

export const videos: Record<VideoSlot, Video> = {
  'home-video': {
    src: null, // TODO: real video of a deep clean, e.g. '/videos/deep-clean.mp4'
    label: 'A deep clean from start to finish',
    poster: {
      src: commons('f/fb/Reingj%C3%B8ringsutstyr_Vasketralle_koster_mopper_rengj%C3%B8ringsmiddel_Skurekrem_Bonemaskin_Tralle_Feiebrett_B%C3%B8ttekott_p%C3%A5_barneskole_i_Voss_Floor_cleaning_equipment_primary_School_Vestland_Norway_2019-11-140056.jpg/1280px-thumbnail.jpg'),
      width: 5472,
      height: 3648,
      alt: 'Cleaning trolleys, mops, a floor machine and bottles of cleaning products in a store room',
      position: '50% 55%',
      credit: { author: 'Wolfmann', href: 'https://commons.wikimedia.org/wiki/File:Reingj%C3%B8ringsutstyr_Vasketralle_koster_mopper_rengj%C3%B8ringsmiddel_Skurekrem_Bonemaskin_Tralle_Feiebrett_B%C3%B8ttekott_p%C3%A5_barneskole_i_Voss_Floor_cleaning_equipment_primary_School_Vestland_Norway_2019-11-140056.jpg', license: 'CC BY-SA 4.0' },
    },
  },
};

/** Every stand-in credit used on the site, for the footer. Real photos (no credit) drop out by themselves. */
export const standInCredits: Credit[] = [
  ...Object.values(photos).map((p) => p.credit),
  ...Object.values(videos).filter((v) => v.src).map((v) => v.poster.credit),
]
  .filter((c): c is Credit => Boolean(c))
  .filter((c, n, all) => all.findIndex((d) => d.href === c.href) === n);
