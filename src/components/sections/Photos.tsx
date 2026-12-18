import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal, SectionHeader } from '@/components/ui/Reveal';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageAlt, getImageUrl, list, text } from '@/lib/cms/helpers';
import { useFollowLink } from '@/lib/links';

type PhotoItem = { title?: string; category?: string };

const Photos = () => {
  const { i18n } = useTranslation();
  const photosCms = useCmsSection('photos');
  const follow = useFollowLink();
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';

  const photos = list<PhotoItem>(photosCms.items).map((item, i) => ({
    id: i + 1,
    src: getImageUrl(photosCms, `photo-${i}`),
    alt: getImageAlt(photosCms, `photo-${i}`),
    title: text(item.title),
    category: text(item.category),
  }));

  const eyebrow = text(photosCms.eyebrow);
  const title = text(photosCms.title);
  const subtitle = text(photosCms.subtitle);
  const viewGallery = text(photosCms.viewGalleryText);
  const viewGalleryLink = text(photosCms.viewGalleryLink) || '/gallery';

  return (
    <section id="photos" className="bg-light-bg scroll-mt-24 md:scroll-mt-32">
      <div className="container-custom section-padding">
        <Reveal>
          <SectionHeader
            fontClass={fontClass}
            eyebrow={eyebrow}
            title={title}
            description={subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-10">
          {photos.map((photo, i) => (
            <Reveal key={photo.id} delay={(['none', 'sm', 'md', 'lg'] as const)[i % 4]}>
              <figure className="group media-frame aspect-[4/3] relative h-full">
                <img
                  src={photo.src}
                  alt={photo.alt || photo.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                {(photo.title || photo.category) && (
                <figcaption className="absolute bottom-0 left-0 right-0 bg-light-text/75 px-4 py-3 text-white">
                  <span className={`text-xs uppercase tracking-wide opacity-90 ${fontClass}`}>{photo.category}</span>
                  <p className={`font-semibold text-sm ${fontClass}`}>{photo.title}</p>
                </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>

        {viewGallery && (
          <Reveal className="text-center">
            <Button size="lg" className={`btn-primary ${fontClass}`} onClick={() => follow(viewGalleryLink)}>
              {viewGallery}
              <ArrowRight className="ml-2 w-5 h-5" aria-hidden />
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Photos;
