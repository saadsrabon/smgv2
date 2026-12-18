import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  EconomicProgramIcon,
  EducationProgramIcon,
  HealthProgramIcon,
  IconTile,
  SocialProgramIcon,
} from '@/components/icons/FoundationIcons';
import { Reveal } from '@/components/ui/Reveal';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageAlt, getImageUrl, list, text } from '@/lib/cms/helpers';
import { useFollowLink } from '@/lib/links';

const ICONS = {
  education: { Icon: EducationProgramIcon, accent: '#2faaa0' },
  health: { Icon: HealthProgramIcon, accent: '#0d9488' },
  social: { Icon: SocialProgramIcon, accent: '#c2410c' },
  economic: { Icon: EconomicProgramIcon, accent: '#be185d' },
} as const;
const ICON_ORDER = Object.keys(ICONS) as (keyof typeof ICONS)[];

type ProgramItem = { key?: string; icon?: string; title?: string; description?: string; features?: string[] };

function useSlidesPerView() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setCount(3);
      else if (window.matchMedia('(min-width: 640px)').matches) setCount(2);
      else setCount(1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

const Programs = () => {
  const { i18n } = useTranslation();
  const programsCms = useCmsSection('programs');
  const follow = useFollowLink();
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';
  const slidesPerView = useSlidesPerView();
  const [offset, setOffset] = useState(0);

  const programs = list<ProgramItem>(programsCms.programs).map((program, i) => {
    const key = text(program.key) || `program-${i}`;
    const iconKey = (program.icon && program.icon in ICONS ? program.icon : program.key && program.key in ICONS ? program.key : ICON_ORDER[i % ICON_ORDER.length]) as keyof typeof ICONS;
    return {
      key,
      title: text(program.title),
      description: text(program.description),
      features: list<string>(program.features).filter((f) => text(f).trim()),
      image: getImageUrl(programsCms, key),
      imageAlt: getImageAlt(programsCms, key),
      ...ICONS[iconKey],
    };
  });
  const learnMoreText = text(programsCms.learnMoreText);
  const learnMoreLink = text(programsCms.learnMoreLink) || '#contact';
  const eyebrow = text(programsCms.eyebrow);
  const tagline = text(programsCms.tagline);

  const maxOffset = Math.max(0, programs.length - slidesPerView);

  useEffect(() => {
    setOffset((prev) => Math.min(prev, maxOffset));
  }, [maxOffset]);

  const goPrev = () => setOffset((o) => Math.max(0, o - 1));
  const goNext = () => setOffset((o) => Math.min(maxOffset, o + 1));

  const gapRem = 1.25;
  const slideBasis =
    slidesPerView === 1
      ? '100%'
      : `calc((100% - ${(slidesPerView - 1) * gapRem}rem) / ${slidesPerView})`;
  const slideStep = `calc((100% - ${(slidesPerView - 1) * gapRem}rem) / ${slidesPerView} + ${gapRem}rem)`;

  return (
    <section id="programs" className="relative overflow-hidden bg-light-bg scroll-mt-20">
      <div className="programs-bg-illustration pointer-events-none absolute inset-0" aria-hidden />

      <div className="container-custom section-padding relative z-10 !pb-12 md:!pb-14">
        <Reveal className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          {eyebrow && <p className={`section-eyebrow text-base ${fontClass}`}>{eyebrow}</p>}
          <h2 className={`section-title ${fontClass}`}>{text(programsCms.title)}</h2>
          <p className={`section-lead mx-auto mt-3 ${fontClass}`}>{text(programsCms.subtitle)}</p>
          {tagline && (
            <p className={`mt-4 text-lg md:text-xl font-semibold text-primary ${fontClass}`}>{tagline}</p>
          )}
        </Reveal>

        <div className="relative">
          {maxOffset > 0 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                disabled={offset === 0}
                className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 sm:flex h-10 w-10 items-center justify-center rounded-full border border-light-border bg-light-bg shadow-sm text-light-text transition-colors hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none -translate-x-1/2 lg:-translate-x-full lg:left-0"
                aria-label={text(programsCms.previousLabel)}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={offset >= maxOffset}
                className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 sm:flex h-10 w-10 items-center justify-center rounded-full border border-light-border bg-light-bg shadow-sm text-light-text transition-colors hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none translate-x-1/2 lg:translate-x-full lg:right-0"
                aria-label={text(programsCms.nextLabel)}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: offset === 0 ? undefined : `translateX(calc(-${offset} * ${slideStep}))`,
              }}
            >
              {programs.map((program) => {
                const { Icon, accent } = program;
                return (
                  <article
                    key={program.key}
                    className="group flex shrink-0 flex-col overflow-hidden rounded-2xl border border-light-border bg-light-surface shadow-sm transition-shadow hover:shadow-md"
                    style={{ flexBasis: slideBasis }}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={program.image}
                        alt={program.imageAlt || program.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-light-text/40 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <IconTile size="sm">
                          <Icon className="h-full w-full" accent={accent} />
                        </IconTile>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <h3 className={`text-xl md:text-2xl font-bold text-light-text leading-snug mb-2 ${fontClass}`}>
                        {program.title}
                      </h3>
                      <p className={`text-base md:text-lg text-light-muted leading-relaxed mb-4 line-clamp-3 ${fontClass}`}>
                        {program.description}
                      </p>

                      <ul className={`space-y-2 mb-5 flex-1 ${fontClass}`}>
                        {program.features.map((feature, fi) => (
                          <li key={`${fi}-${feature}`} className="flex gap-2 text-sm md:text-base text-light-muted leading-snug">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {learnMoreText && (
                      <button
                        type="button"
                        onClick={() => follow(learnMoreLink)}
                        className={`inline-flex items-center gap-1 text-base font-semibold text-primary hover:gap-2 transition-all ${fontClass}`}
                      >
                        {learnMoreText}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {maxOffset > 0 && (
            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: maxOffset + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setOffset(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === offset ? 'w-8 bg-primary' : 'w-2 bg-light-border hover:bg-primary/40'
                  }`}
                  aria-label={`${text(programsCms.slideLabel)} ${i + 1}`}
                  aria-current={i === offset}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Programs;
