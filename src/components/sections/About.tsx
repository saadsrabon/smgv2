import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Play } from 'lucide-react';
import { Reveal, SectionHeader } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageAlt, getImageUrl, list, text } from '@/lib/cms/helpers';
import type { CmsImage } from '@/lib/cms/types';
import { usePublicImpactMetrics } from '@/lib/usePublicImpactMetrics';
import type { PublicImpactMetrics } from '@/lib/googleSheets';

type TimelineItem = { year?: string; title?: string; text?: string; link?: string };
type StoryStat = { metric?: string; label?: string; value?: string };
type StoryLink = { label?: string; href?: string };
type PhotoItem = { title?: string; category?: string };

const About = () => {
  const { i18n } = useTranslation();
  const about = useCmsSection('about');
  const photosCms = useCmsSection('photos');
  const { data: publicMetrics } = usePublicImpactMetrics();
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const videoUrl = text(about.videoUrl);
  const aboutVideoPreview = getImageUrl(about, 'video-preview');
  const previewAlt = text(list<CmsImage>(about.images).find((i) => i.key === 'video-preview')?.alt);
  const title = text(about.title);
  const eyebrow = text(about.eyebrow);
  const videoCaption = text(about.videoCaption);
  const domain = text(about.domain);
  const domainUrl = text(about.domainUrl) || (domain ? `https://${domain.replace(/^https?:\/\//, '')}` : '');
  const email = text(about.email);
  const statement = text(about.statement);
  const purpose = text(about.purpose);

  const facts = [
    { label: text(about.legalNameLabel), value: text(about.legalName) },
    { label: text(about.domainLabel), value: domain, href: domainUrl },
    { label: text(about.emailLabel), value: email, href: email ? `mailto:${email}` : '' },
  ].filter((f) => f.value);

  const storyHeading = text(about.storyHeading);
  const storyIntro = text(about.storyIntro);
  const timeline = list<TimelineItem>(about.storyTimeline)
    .map((t) => ({ year: text(t.year), title: text(t.title), body: text(t.text), link: text(t.link) }))
    .filter((t) => t.year || t.title || t.body);
  const storyStats = list<StoryStat>(about.storyStats)
    .map((m) => ({
      label: text(m.label),
      value: text(m.value) || publicMetrics?.[m.metric as keyof PublicImpactMetrics] || '',
    }))
    .filter((m) => m.label && m.value);
  const storyPhotos = list<PhotoItem>(photosCms.items)
    .slice(0, 4)
    .map((item, i) => ({
      src: getImageUrl(photosCms, `photo-${i}`),
      alt: getImageAlt(photosCms, `photo-${i}`) || text(item.title),
      title: text(item.title),
    }));
  const storyPhotosHeading = text(about.storyPhotosHeading);
  const storyStatsHeading = text(about.storyStatsHeading);
  const storyLinks = list<StoryLink>(about.storyLinks)
    .map((l) => ({ label: text(l.label), href: text(l.href) }))
    .filter((l) => l.label && l.href);
  const showStory = Boolean(storyHeading && timeline.length);

  useEffect(() => {
    const triggerVideoPlay = () => setIsVideoPlaying(true);
    window.addEventListener('about:playVideo', triggerVideoPlay);
    return () => window.removeEventListener('about:playVideo', triggerVideoPlay);
  }, []);

  useEffect(() => {
    setIsVideoPlaying(false);
  }, [i18n.language]);

  return (
    <section id="about" className="section-band-alt scroll-mt-24 md:scroll-mt-32">
      <div className="container-custom section-padding">
        <SectionHeader
          align="center"
          fontClass={fontClass}
          eyebrow={eyebrow}
          title={title}
        />

        <div className="max-w-7xl mx-auto space-y-10 lg:space-y-12">
          {videoUrl && (
          <Reveal className="mx-auto w-full max-w-4xl">
            <div className="about-video-frame media-frame relative w-full aspect-video sm:aspect-[16/10] shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
              {!isVideoPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center bg-light-bg">
                  <img
                    src={aboutVideoPreview}
                    alt={previewAlt || videoCaption}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-light-text/5 transition-colors group-hover:bg-light-text/10 pointer-events-none" aria-hidden />
                  <button
                    type="button"
                    onClick={() => setIsVideoPlaying(true)}
                    className="relative z-10 group"
                    aria-label={text(about.playVideoLabel)}
                  >
                    <div className="relative flex h-[4.25rem] w-[4.25rem] sm:h-[4.75rem] sm:w-[4.75rem] items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-white/40 video-play-button transition-transform group-hover:scale-105">
                      <Play className="ml-1 h-8 w-8 sm:h-9 sm:w-9" fill="currentColor" aria-hidden />
                    </div>
                  </button>
                  {videoCaption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-light-text/50 to-transparent px-5 py-4 pointer-events-none">
                      <p className={`text-sm font-semibold text-white drop-shadow-sm ${fontClass}`}>{videoCaption}</p>
                    </div>
                  )}
                </div>
              ) : (
                <iframe
                  src={videoUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={videoCaption || title}
                />
              )}
            </div>
          </Reveal>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <Reveal delay="sm" className={`prose-ngo text-light-text ${fontClass}`}>
              <p className="whitespace-pre-line">{statement}</p>
            </Reveal>
            <Reveal delay="md" className={`prose-ngo text-light-text ${fontClass}`}>
              <p className="whitespace-pre-line">{purpose}</p>
            </Reveal>
          </div>

          <Reveal delay="lg">
            <dl
              className={`grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-light-border text-light-text ${fontClass}`}
            >
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm font-semibold text-light-muted">{fact.label}</dt>
                  <dd className="mt-1 font-medium">
                    {fact.href ? (
                      <a href={fact.href} className="text-primary hover:underline font-medium break-all">
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {showStory && (
            <div id="our-story" className={`scroll-mt-24 md:scroll-mt-32 pt-10 border-t border-light-border text-light-text ${fontClass}`}>
              <Reveal>
                <h3 className="text-2xl md:text-3xl font-bold text-center">{storyHeading}</h3>
                {storyIntro && (
                  <p className="mt-3 text-center text-light-muted max-w-3xl mx-auto leading-relaxed">{storyIntro}</p>
                )}
              </Reveal>

              <ol className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-4">
                {timeline.map((item, i) => (
                  <Reveal
                    as="li"
                    key={`${i}-${item.year}`}
                    delay={(['none', 'sm', 'md', 'lg'] as const)[i % 4]}
                    className="h-full rounded-2xl border border-light-border bg-white p-5 shadow-sm"
                  >
                      <p className="text-sm font-bold text-primary">{item.year}</p>
                      {item.title && <p className="mt-1 font-semibold">{item.title}</p>}
                      {item.body && <p className="mt-2 text-sm text-light-muted leading-relaxed">{item.body}</p>}
                      {item.link && (
                        <SmartLink
                          href={item.link}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          {storyLinks.find((l) => l.href === item.link)?.label || item.title}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </SmartLink>
                      )}
                  </Reveal>
                ))}
              </ol>

              {storyStats.length > 0 && (
                <Reveal className="mt-10">
                  {storyStatsHeading && <h4 className="text-lg font-semibold text-center mb-4">{storyStatsHeading}</h4>}
                  <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {storyStats.map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-white border border-light-border p-5 text-center">
                        <dd className="stat-value">{stat.value}</dd>
                        <dt className="stat-label mt-1">{stat.label}</dt>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}

              {storyPhotos.length > 0 && (
                <Reveal className="mt-10">
                  {storyPhotosHeading && <h4 className="text-lg font-semibold text-center mb-4">{storyPhotosHeading}</h4>}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                    {storyPhotos.map((photo, i) => (
                      <figure key={`${i}-${photo.src}`} className="media-frame aspect-[4/3] relative">
                        <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </Reveal>
              )}

              {storyLinks.length > 0 && (
                <Reveal className="mt-8 flex flex-wrap justify-center gap-3">
                  {storyLinks.map((link) => (
                    <SmartLink
                      key={`${link.label}-${link.href}`}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </SmartLink>
                  ))}
                </Reveal>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
