import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageUrl, text } from '@/lib/cms/helpers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

function setMeta(selector: string, value: string) {
  if (value) document.querySelector(selector)?.setAttribute('content', value);
}

/** Applies CMS "Site settings": browser tab title/description on the home page, and the favicon. */
export default function SiteMeta() {
  const site = useCmsSection('site');
  const { pathname } = useLocation();
  const title = text(site.seoTitle);
  const description = text(site.seoDescription);
  const favicon = getImageUrl(site, 'favicon', '');

  useEffect(() => {
    if (!favicon) return;
    document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
      link.href = favicon;
    });
  }, [favicon]);

  useEffect(() => {
    if (pathname !== '/') return;
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
  }, [pathname, title, description]);

  return pathname === '/' && title ? <HomeTitle title={title} description={description} /> : null;
}

function HomeTitle({ title, description }: { title: string; description: string }) {
  useDocumentMeta({ title, description: description || undefined });
  return null;
}
