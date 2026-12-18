import { useTranslation } from 'react-i18next';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageAlt, getImageUrl, list, text } from '@/lib/cms/helpers';
import { SmartLink } from '@/components/ui/SmartLink';

const COLOR_STYLES = {
  primary: { badge: 'bg-primary/10 text-primary', bar: 'bg-primary' },
  teal: { badge: 'bg-secondary-teal/10 text-secondary-teal', bar: 'bg-secondary-teal' },
  orange: { badge: 'bg-secondary-orange/10 text-secondary-orange', bar: 'bg-secondary-orange' },
  pink: { badge: 'bg-secondary-pink/10 text-secondary-pink', bar: 'bg-secondary-pink' },
} as const;
type ColorKey = keyof typeof COLOR_STYLES;
const COLOR_ORDER = Object.keys(COLOR_STYLES) as ColorKey[];

/** Colours for activities saved before the colour field existed. */
const LEGACY_CATEGORY_COLORS: Record<string, ColorKey> = {
  Education: 'primary',
  Digital: 'teal',
  Health: 'orange',
  শিক্ষা: 'primary',
  ডিজিটাল: 'teal',
  স্বাস্থ্য: 'orange',
};

function styleFor(color: string | undefined, category: string, index: number) {
  const key = (color && color in COLOR_STYLES ? color : LEGACY_CATEGORY_COLORS[category]) as ColorKey | undefined;
  return COLOR_STYLES[key ?? COLOR_ORDER[index % COLOR_ORDER.length]];
}

type ActivityItem = {
  title: string;
  description: string;
  location: string;
  schedule: string;
  category: string;
  participants: number | string;
  color?: string;
};

const OngoingActivities = () => {
  const { i18n } = useTranslation();
  const activitiesCms = useCmsSection('activities');
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';

  const activities = list<ActivityItem>(activitiesCms.activities).map((item, i) => ({
    ...item,
    id: i + 1,
    image: getImageUrl(activitiesCms, `activity-${i}`),
    imageAlt: getImageAlt(activitiesCms, `activity-${i}`),
    styles: styleFor(item.color, text(item.category), i),
  }));

  const eyebrow = text(activitiesCms.eyebrow);
  const title = text(activitiesCms.title);
  const subtitle = text(activitiesCms.subtitle);
  const activeProgramsLabel = text(activitiesCms.activeProgramsLabel);
  const participantsLabel = text(activitiesCms.participantsLabel);
  const ctaText = text(activitiesCms.ctaText);
  const ctaLink = text(activitiesCms.ctaLink) || '#contact';

  return (
    <section id="activities" className="relative scroll-mt-20 overflow-hidden bg-light-bg">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(47,170,160,0.06)_0%,transparent_42%)]"
        aria-hidden
      />

      <div className="container-custom relative section-padding !py-10 md:!py-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <p className={`section-eyebrow text-base ${fontClass}`}>{eyebrow}</p>
            <h2 className={`section-title mb-3 ${fontClass}`}>{title}</h2>
            <p className={`section-lead max-w-xl ${fontClass}`}>{subtitle}</p>
          </div>
          <p className={`text-lg font-semibold text-primary ${fontClass}`}>
            {activities.length} {activeProgramsLabel}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {activities.map((activity, index) => {
            const { styles } = activity;
            return (
              <Reveal key={activity.id} delay={(['none', 'sm', 'md', 'lg'] as const)[index % 4]}>
                <article className="group card-editorial overflow-hidden h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.imageAlt || activity.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {activity.category && (
                    <div className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold ${styles.badge} ${fontClass}`}>
                      {activity.category}
                    </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className={`text-xl font-bold text-light-text mb-2 ${fontClass}`}>{activity.title}</h3>
                    <p className={`text-light-muted text-sm leading-relaxed mb-4 flex-1 ${fontClass}`}>{activity.description}</p>

                    <ul className={`space-y-2 text-sm text-light-muted mb-4 ${fontClass}`}>
                      <li className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />
                        <span>{activity.schedule}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />
                        <span>{activity.location}</span>
                      </li>
                    </ul>

                    <div className="flex items-center justify-between pt-4 border-t border-light-border">
                      <span className={`text-sm font-medium text-primary ${fontClass}`}>
                        {text(activity.participants) && `${activity.participants} ${participantsLabel}`}
                      </span>
                      {ctaText && (
                        <SmartLink
                          href={ctaLink}
                          className={`inline-flex items-center gap-1 text-sm font-semibold text-light-text hover:text-primary transition-colors ${fontClass}`}
                        >
                          {ctaText}
                          <ArrowUpRight className="w-4 h-4" aria-hidden />
                        </SmartLink>
                      )}
                    </div>
                    <div className={`mt-3 h-1 w-full rounded-full ${styles.bar}`} aria-hidden />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OngoingActivities;
