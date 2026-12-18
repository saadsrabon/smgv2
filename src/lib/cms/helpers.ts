import type { CmsImage } from './types';
import { fallbackImageFor } from './homepageFallback';

type Section = Record<string, unknown>;

/** CMS content wins; missing fields come from the built-in defaults. */
export function mergeSection(fallback: Section, api?: Section | null): Section {
  if (!api || Object.keys(api).length === 0) return fallback;
  const merged: Section = { ...fallback, ...api };
  if (Array.isArray(api.images) || Array.isArray(fallback.images)) {
    merged.images = mergeImages((fallback.images as CmsImage[]) || [], (api.images as CmsImage[]) || []);
  }
  return merged;
}

function mergeImages(fallback: CmsImage[], api: CmsImage[]): CmsImage[] {
  const map = new Map(fallback.map((i) => [i.key, i]));
  for (const img of api) {
    if (img.url) map.set(img.key, { ...map.get(img.key), ...img });
  }
  return Array.from(map.values()).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

/** Uploaded image for a slot, or the built-in fallback image. */
export function getImageUrl(section: Section | undefined, key: string, fallback?: string): string {
  const images = section?.images as CmsImage[] | undefined;
  const found = images?.find((i) => i.key === key);
  return found?.url || fallback || fallbackImageFor(key);
}

export function text(value: unknown): string {
  return value === undefined || value === null ? '' : String(value);
}

export function list<T = Record<string, unknown>>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/** tel: link that also works for numbers written with Bangla digits. */
export function telHref(phone: string) {
  const ascii = phone.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6));
  return `tel:${ascii.replace(/[^\d+]/g, '')}`;
}

/** Alt text saved for an image slot in the CMS ('' when none). */
export function getImageAlt(section: Section | undefined, key: string): string {
  const images = section?.images as CmsImage[] | undefined;
  return images?.find((i) => i.key === key)?.alt ?? '';
}
