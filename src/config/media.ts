// Stand-in photographs and video slots. Every stand-in is a free-licence photo from Wikimedia Commons,
// credited in the footer. Swap them for S.G Shine and Shield's own photos and videos (see docs/photos.md).

export interface Credit {
  author: string;
  href: string;
  license: string;
}

export interface Picture {
  /** 1280px-wide source. Wikimedia thumbnails also come at 960px and 1920px (see srcsetFor). */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
  /** Present while this is a stand-in; remove it when the photo is S.G Shine and Shield's own. */
  credit?: Credit;
}

const commons = (file: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${file}`;

/** A srcset for Wikimedia thumbnails (960, 1280 and 1920 wide); a single entry for any other file. */
export function srcsetFor(p: Picture): string | undefined {
  if (!p.src.includes('/1280px-')) return undefined;
  return [960, 1280, 1920].map((w) => `${p.src.replace('/1280px-', `/${w}px-`)} ${w}w`).join(', ');
}

export type PhotoSlot = 'hero' | 'kit' | 'kitchen' | 'sofa';

export const photos: Record<PhotoSlot, Picture> = {
  hero: {
    src: commons('7/72/Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg/1280px-Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg'),
    width: 6048,
    height: 4032,
    alt: 'A gloved hand wiping a coffee table with a cloth and spray in a sunlit living room',
    position: '68% 45%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cleaning_a_coffee_table_at_home_with_cleaning_supplies_and_worn_furniture.jpg', license: 'CC BY 2.0' },
  },
  kit: {
    src: commons('2/20/High-Pressure-Cleaning-with-Personal-Protective-Equipment-01.jpg/1280px-High-Pressure-Cleaning-with-Personal-Protective-Equipment-01.jpg'),
    width: 3758,
    height: 2505,
    alt: 'A worker in waterproofs cleaning with a pressure washer',
    position: '40% 50%',
    credit: { author: 'CEphoto, Uwe Aranas', href: 'https://commons.wikimedia.org/wiki/File:High-Pressure-Cleaning-with-Personal-Protective-Equipment-01.jpg', license: 'CC BY-SA 3.0' },
  },
  kitchen: {
    src: commons('d/d9/Modern_kitchen_and_dining_area_in_a_simple_home_setting_showing_light_colors_and_minimal_decor.jpg/1280px-Modern_kitchen_and_dining_area_in_a_simple_home_setting_showing_light_colors_and_minimal_decor.jpg'),
    width: 6016,
    height: 4016,
    alt: 'A white kitchen with dark counters beside a dining table',
    position: '30% 55%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Modern_kitchen_and_dining_area_in_a_simple_home_setting_showing_light_colors_and_minimal_decor.jpg', license: 'CC BY 2.0' },
  },
  sofa: {
    src: commons('f/fa/Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg/1280px-Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg'),
    width: 6016,
    height: 4016,
    alt: 'A yellow fabric sofa with cushions behind a low coffee table',
    position: '40% 60%',
    credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg', license: 'CC BY 2.0' },
  },
};

export type VideoSlot = 'home-video' | 'home' | 'floor';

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
  home: {
    src: null, // TODO: real video of a home deep clean
    label: 'A home deep clean',
    poster: {
      src: commons('9/9d/Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg/1280px-Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg'),
      width: 6048,
      height: 4032,
      alt: 'Someone vacuuming a patterned rug in a bright living room',
      position: '55% 60%',
      credit: { author: 'Shixart1985', href: 'https://commons.wikimedia.org/wiki/File:Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg', license: 'CC BY 2.0' },
    },
  },
  floor: {
    src: null, // TODO: real video of floor or marble polishing
    label: 'Floor and marble polishing',
    poster: {
      src: commons('f/f0/%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg/1280px-%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg'),
      width: 5616,
      height: 3744,
      alt: 'A worker polishing a glossy stone floor with a rotary machine',
      position: '65% 50%',
      credit: { author: 'Arayabee', href: 'https://commons.wikimedia.org/wiki/File:%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B0%E0%B8%AD%E0%B8%B2%E0%B8%94.jpg', license: 'CC BY-SA 4.0' },
    },
  },
};

/** Every stand-in credit used on the site, for the footer. Real photos (no credit) drop out by themselves. */
export const standInCredits: Credit[] = [
  ...Object.values(photos).map((p) => p.credit),
  ...Object.values(videos).map((v) => v.poster.credit),
].filter((c): c is Credit => Boolean(c));
