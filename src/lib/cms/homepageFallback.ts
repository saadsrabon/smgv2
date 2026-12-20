import educationImg from '@/assets/hero/education-B1rO235h.jpeg';
import photo1 from '@/assets/hero/PHOTO-2024-06-09-10-22-25.jpg';
import photo2 from '@/assets/hero/PHOTO-2024-10-01-08-46-54.jpg';
import tailorImg from '@/assets/hero/tailorMachin-CgXAI2ci.png';
import logo from '@/assets/LOGO-removebg-preview.png';

import { CMS_DEFAULTS, CMS_SECTION_KEYS, type CmsLocale } from './cmsDefaults';
import type { CmsImage, HomepageSections } from './types';

/** Built-in photos used when a CMS image slot has no upload. */
export const FALLBACK_PHOTOS = [educationImg, photo1, photo2, tailorImg];
export const FALLBACK_LOGO = logo;

const PROGRAM_IMAGES: Record<string, string> = {
  education: educationImg,
  health: photo2,
  social: photo1,
  economic: tailorImg,
};
const ACTIVITY_IMAGES = [educationImg, educationImg, photo1, photo2];

/** Built-in image for a slot key, used when the CMS has no uploaded image for it. */
export function fallbackImageFor(key: string, index = 0): string {
  const numbered = key.match(/^(slide|photo|activity)-(\d+)$/);
  if (numbered) {
    const i = Number(numbered[2]);
    if (numbered[1] === 'activity') return ACTIVITY_IMAGES[i % ACTIVITY_IMAGES.length];
    return FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length];
  }
  if (PROGRAM_IMAGES[key]) return PROGRAM_IMAGES[key];
  if (key === 'featured-story' || key === 'footer-bg') return photo2;
  if (key === 'video-preview') return '/about-video-preview.png';
  if (key === 'logo') return logo;
  if (key === 'favicon') return '';
  return FALLBACK_PHOTOS[index % FALLBACK_PHOTOS.length];
}

function withFallbackImages(content: Record<string, unknown>): Record<string, unknown> {
  const images = content.images as CmsImage[] | undefined;
  if (!Array.isArray(images)) return content;
  return {
    ...content,
    images: images.map((img, i) => ({ ...img, url: img.url || fallbackImageFor(img.key, i) })),
  };
}

function buildLocale(locale: CmsLocale): HomepageSections {
  const sections: HomepageSections = {};
  for (const key of CMS_SECTION_KEYS) {
    sections[key] = withFallbackImages(CMS_DEFAULTS[key][locale]);
  }
  return sections;
}

export const homepageFallback = {
  en: buildLocale('en'),
  bn: buildLocale('bn'),
};

export function getFallbackResponse(locale: CmsLocale) {
  return { locale, sections: homepageFallback[locale] };
}
