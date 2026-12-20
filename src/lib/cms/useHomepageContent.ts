import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { fetchHomepage } from './api';
import { getFallbackResponse, homepageFallback } from './homepageFallback';
import { mergeSection } from './helpers';
import type { CmsSectionKey } from './cmsDefaults';

export function useCmsLocale(): 'en' | 'bn' {
  const { i18n } = useTranslation();
  return i18n.language === 'bn' ? 'bn' : 'en';
}

export function useHomepageContent() {
  const locale = useCmsLocale();

  return useQuery({
    queryKey: ['homepage', locale],
    queryFn: () => fetchHomepage(locale),
    placeholderData: getFallbackResponse(locale),
    staleTime: 60 * 1000,
    retry: 1,
  });
}

/** Content of one CMS section in the current language (CMS values over built-in defaults). */
export function useCmsSection(sectionKey: CmsSectionKey): Record<string, unknown> {
  const locale = useCmsLocale();
  const { data } = useHomepageContent();

  const fallback = homepageFallback[locale][sectionKey];
  const apiSection = data?.sections?.[sectionKey];

  return mergeSection(fallback, apiSection);
}
