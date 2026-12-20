import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';
import { Reveal, SectionHeader } from '@/components/ui/Reveal';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageUrl, list, text } from '@/lib/cms/helpers';
import type { CmsImage } from '@/lib/cms/types';

const About = () => {
  const { i18n } = useTranslation();
  const about = useCmsSection('about');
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
        </div>
      </div>
    </section>
  );
};

export default About;
