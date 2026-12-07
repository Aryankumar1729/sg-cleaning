// Stand-in photographs and video slots. Every stand-in is a free-licence photo from Wikimedia Commons,
// credited in the footer. Swap them for S.G Shine & Shield's own photos and videos (see docs/photos.md).

export interface Credit {
  author: string;
  href: string;
  license: string;
  /** Where the photo comes from, when it isn't Wikimedia Commons. */
  source?: 'Pexels';
}

export interface Picture {
  /** 1280px-wide source. Wikimedia thumbnails also come at 960px and 1920px (see srcsetFor). */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
  /** Present while this is a stand-in; remove it when the photo is S.G Shine & Shield's own. */
  credit?: Credit;
}

const commons = (file: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${file}`;

/** A srcset (960, 1280 and 1920 wide) for Wikimedia thumbnails and Pexels photos; a single entry for any other file. */
export function srcsetFor(p: Picture): string | undefined {
  if (p.src.startsWith('https://images.pexels.com/') && p.src.includes('w=1280')) {
    return [960, 1280, 1920].map((w) => `${p.src.replace('w=1280', `w=${w}`)} ${w}w`).join(', ');
  }
  if (!p.src.includes('/1280px-')) return undefined;
  return [960, 1280, 1920].map((w) => `${p.src.replace('/1280px-', `/${w}px-`)} ${w}w`).join(', ');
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
    // Pexels License: free to use, credit not required but given
    src: 'https://images.pexels.com/photos/6197108/pexels-photo-6197108.jpeg?auto=compress&cs=tinysrgb&w=1280',
    width: 6123,
    height: 4082,
    alt: '',
    position: '80% 35%',
    credit: { author: 'Tima Miroshnichenko', href: 'https://www.pexels.com/photo/group-of-people-cleaning-a-dining-room-6197108/', license: 'Pexels License', source: 'Pexels' },
  },
  'home': {
    src: commons('9/9d/Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg/1280px-Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg'),
    width: 6048,
    height: 4032,
    alt: 'Someone vacuuming a patterned rug in a bright living room',
    position: '55% 60%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg', license: 'CC BY 2.0' },
  },
  'move': {
    src: commons('6/67/Woman_cleaning_kitchen_cabinets_in_a_bright_home.jpg/1280px-Woman_cleaning_kitchen_cabinets_in_a_bright_home.jpg'),
    width: 6048,
    height: 4032,
    alt: 'A cleaner in yellow gloves wiping the top of a kitchen cabinet',
    position: '50% 40%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Woman_cleaning_kitchen_cabinets_in_a_bright_home.jpg', license: 'CC BY 2.0' },
  },
  'kitchen': {
    src: commons('4/45/Person_cleaning_a_wooden_countertop_in_a_bright_room_using_orange_cleaning_spray_and_wearing_rubber_gloves.jpg/1280px-Person_cleaning_a_wooden_countertop_in_a_bright_room_using_orange_cleaning_spray_and_wearing_rubber_gloves.jpg'),
    width: 6048,
    height: 4032,
    alt: 'Gloved hands spraying and wiping a kitchen counter',
    position: '60% 55%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Person_cleaning_a_wooden_countertop_in_a_bright_room_using_orange_cleaning_spray_and_wearing_rubber_gloves.jpg', license: 'CC BY 2.0' },
  },
  'bathroom': {
    src: commons('9/99/Grundreinigung-Fliesenboden.jpg/1280px-Grundreinigung-Fliesenboden.jpg'),
    width: 3456,
    height: 2784,
    alt: 'A scrubbing machine deep cleaning a tiled bathroom floor',
    position: '45% 60%',
    credit: { author: 'Moritz Borkowski', href: 'https://commons.wikimedia.org/wiki/File:Grundreinigung-Fliesenboden.jpg', license: 'CC BY-SA 4.0' },
  },
  'sofa': {
    src: commons('7/72/Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg/1280px-Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg'),
    width: 6048,
    height: 4032,
    alt: 'A cleaner in yellow gloves wiping a coffee table in front of a sofa',
    position: '50% 50%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg', license: 'CC BY 2.0' },
  },
  'carpet': {
    src: commons('9/94/Cleaning_the_floor_with_a_vacuum_cleaner_in_a_home_setting.jpg/1280px-Cleaning_the_floor_with_a_vacuum_cleaner_in_a_home_setting.jpg'),
    width: 6048,
    height: 4032,
    alt: 'A vacuum cleaner head running over a rug',
    position: '50% 60%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cleaning_the_floor_with_a_vacuum_cleaner_in_a_home_setting.jpg', license: 'CC BY 2.0' },
  },
  'floor': {
    src: commons('f/f0/%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg/1280px-%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg'),
    width: 5616,
    height: 3744,
    alt: 'A worker polishing a glossy stone floor with a rotary machine',
    position: '65% 50%',
    credit: { author: 'Arayabee', href: 'https://commons.wikimedia.org/wiki/File:%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg', license: 'CC BY-SA 4.0' },
  },
  'water-tank': {
    src: commons('2/29/Water_Tanks_on_the_Roof.jpg/1280px-Water_Tanks_on_the_Roof.jpg'),
    width: 4272,
    height: 2848,
    alt: 'Water tanks on the rooftops of a row of city houses',
    position: '50% 30%',
    credit: { author: 'BohunkaNika', href: 'https://commons.wikimedia.org/wiki/File:Water_Tanks_on_the_Roof.jpg', license: 'CC BY-SA 4.0' },
  },
  'windows': {
    src: commons('1/10/Middle-aged_woman_cleaning_a_window_with_a_cloth_and_spray_cleaner.jpg/1280px-Middle-aged_woman_cleaning_a_window_with_a_cloth_and_spray_cleaner.jpg'),
    width: 6048,
    height: 4032,
    alt: 'A cleaner in gloves wiping a window from inside the room with a cloth and spray',
    position: '60% 40%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Middle-aged_woman_cleaning_a_window_with_a_cloth_and_spray_cleaner.jpg', license: 'CC BY 2.0' },
  },
  'pest': {
    src: commons('c/c2/A_day_in_the_life-_Pest_Management_Journeyman.jpeg/1280px-A_day_in_the_life-_Pest_Management_Journeyman.jpeg'),
    width: 5020,
    height: 3477,
    alt: 'A pest control technician in a respirator and gloves spraying treatment into a gap overhead',
    position: '35% 50%',
    credit: { author: 'Savannah Waters, U.S. Air Force', href: 'https://commons.wikimedia.org/wiki/File:A_day_in_the_life-_Pest_Management_Journeyman.jpeg', license: 'Public domain' },
  },
  'office': {
    src: commons('d/d3/Modern_office_space_closeup.jpg/1280px-Modern_office_space_closeup.jpg'),
    width: 6016,
    height: 4016,
    alt: 'A bright, tidy office with a white desk and a plant',
    position: '50% 55%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Modern_office_space_closeup.jpg', license: 'CC BY 2.0' },
  },
  'restaurant': {
    src: commons('8/8d/DZ6_0553_Busy_kitchen_staff_prepare_meals_behind_the_counter_as_a_customer_waits_and_watches.jpg/1280px-DZ6_0553_Busy_kitchen_staff_prepare_meals_behind_the_counter_as_a_customer_waits_and_watches.jpg'),
    width: 6048,
    height: 4024,
    alt: 'Kitchen staff at steel counters in a busy restaurant kitchen',
    position: '40% 50%',
    credit: { author: 'PattayaPatrol', href: 'https://commons.wikimedia.org/wiki/File:DZ6_0553_Busy_kitchen_staff_prepare_meals_behind_the_counter_as_a_customer_waits_and_watches.jpg', license: 'CC BY-SA 4.0' },
  },
};

export type VideoSlot = 'home-video';

export interface Video {
  /** Path to the real video, e.g. '/videos/home.mp4'. While null, the slot shows its poster and a "coming soon" line. */
  src: string | null;
  poster: Picture;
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
