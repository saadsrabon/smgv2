import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Play } from 'lucide-react';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageAlt, getImageUrl, list, text } from '@/lib/cms/helpers';
import { useFollowLink } from '@/lib/links';
import { usePublicImpactMetrics } from '@/lib/usePublicImpactMetrics';
import type { PublicImpactMetrics } from '@/lib/googleSheets';
import { Button } from '@/components/ui/button';

type StatItem = { metric?: string; label?: string; value?: string };

function HeroHeadline({ language, title, highlight }: { language: string; title: string; highlight: string }) {
  const fontClass = language === 'bn' ? 'font-bengali' : 'font-english hero-headline-en';
  const className = `text-[2.25rem] sm:text-[2.65rem] lg:text-[3.125rem] font-bold leading-[1.12] tracking-tight text-light-text ${fontClass}`;
  const index = highlight ? title.toLowerCase().indexOf(highlight.toLowerCase()) : -1;

  if (index === -1) return <h1 className={className}>{title}</h1>;

  return (
    <h1 className={className}>
      {title.slice(0, index)}
      <span className="relative inline-block text-primary">
        {title.slice(index, index + highlight.length)}
        <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary rounded-full" aria-hidden />
      </span>
      {title.slice(index + highlight.length)}
    </h1>
  );
}

const Hero = () => {
  const { i18n } = useTranslation();
  const hero = useCmsSection('hero');
  const { data: publicMetrics } = usePublicImpactMetrics();
  const follow = useFollowLink();
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const slideLabels = list<string>(hero.slideLabels);
  const slideCount = Math.max(slideLabels.length, 1);
  const slides = Array.from({ length: slideCount }, (_, i) => ({
    src: getImageUrl(hero, `slide-${i}`),
    alt: getImageAlt(hero, `slide-${i}`),
    label: text(slideLabels[i]),
  }));

  useEffect(() => {
    setCurrentImageIndex((i) => (i < slides.length ? i : 0));
    const id = window.setInterval(() => {
      setCurrentImageIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const watchStory = () => {
    follow('#about');
    window.setTimeout(() => window.dispatchEvent(new Event('about:playVideo')), 650);
  };

  const stats = list<StatItem>(hero.statItems).map((stat) => ({
    v: text(stat.value) || publicMetrics?.[stat.metric as keyof PublicImpactMetrics] || '—',
    l: text(stat.label),
  }));

  const title = text(hero.title);
  const subtitle = text(hero.subtitle);
  const ctaText = text(hero.ctaText);
  const ctaLink = text(hero.ctaLink) || '#about';
  const watchStoryText = text(hero.watchStoryText);
  const current = slides[currentImageIndex] ?? slides[0];

  return (
    <section
      id="home"
      className="scroll-mt-[5.25rem] relative overflow-hidden bg-light-bg pt-[5.25rem]"
    >
      <div className="hero-bg-illustration pointer-events-none absolute inset-0" aria-hidden />

      <div className="container-custom relative z-10 py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-6 space-y-5">
            <HeroHeadline language={i18n.language} title={title} highlight={text(hero.highlightWord)} />

            <p className={`text-lg md:text-xl text-light-muted leading-relaxed max-w-md ${fontClass}`}>{subtitle}</p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Button
                size="lg"
                className={`btn-primary rounded-full px-6 w-full sm:w-auto justify-center ${fontClass}`}
                onClick={() => follow(ctaLink)}
              >
                {ctaText}
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden />
              </Button>
              {watchStoryText && (
              <button
                type="button"
                onClick={watchStory}
                className={`btn-hero-video w-full sm:w-auto ${fontClass}`}
              >
                <span className="btn-hero-video-icon" aria-hidden>
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </span>
                <span className="text-left leading-snug">
                  {watchStoryText}
                </span>
              </button>
              )}
            </div>

            {stats.length > 0 && (
            <div className="flex flex-wrap gap-6 pt-3 border-t border-light-border/80">
              {stats.map((s, i) => (
                <div key={`${s.l}-${i}`}>
                  <div className="text-xl font-bold text-light-text tabular-nums">{s.v}</div>
                  <div className={`text-xs text-light-muted ${fontClass}`}>{s.l}</div>
                </div>
              ))}
            </div>
            )}
          </div>

          <div className="lg:col-span-6 relative pb-10 lg:pb-12">
            <div className="relative mx-auto max-w-lg lg:max-w-none lg:ml-auto">
              <div className="hero-photo-main relative aspect-[5/4] max-h-[min(54vh,420px)] overflow-hidden rounded-2xl border border-light-border shadow-[0_12px_40px_rgba(47,170,160,0.12)]">
                {slides.map((slide, i) => (
                  <img
                    key={`slide-${i}`}
                    src={slide.src}
                    alt={slide.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                      i === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                ))}
                {current?.label && (
                <div
                  className={`absolute bottom-3 left-3 rounded-full bg-light-bg/95 px-3 py-1 text-xs font-semibold text-primary border border-primary/20 ${fontClass}`}
                >
                  {current.label}
                </div>
                )}
              </div>

              {/* Thumbnail strip — brand ring on active */}
              <div className="absolute -bottom-3 right-4 flex gap-2 lg:-bottom-4 lg:right-6">
                {slides.map((slide, i) => (
                  <button
                    key={`thumb-${i}`}
                    type="button"
                    onClick={() => setCurrentImageIndex(i)}
                    className={`h-14 w-14 overflow-hidden rounded-xl border-2 transition-all ${
                      i === currentImageIndex
                        ? 'border-primary scale-105 shadow-md'
                        : 'border-light-border opacity-80 hover:opacity-100'
                    }`}
                    aria-label={slide.label}
                  >
                    <img src={slide.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
