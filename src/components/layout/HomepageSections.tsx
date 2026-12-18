import type { ComponentType } from 'react';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Programs from '@/components/sections/Programs';
import Impact from '@/components/sections/Impact';
import Photos from '@/components/sections/Photos';
import OngoingActivities from '@/components/sections/OngoingActivities';
import Contact from '@/components/sections/Contact';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { list, text } from '@/lib/cms/helpers';

const SECTION_COMPONENTS: Record<string, ComponentType> = {
  hero: Hero,
  about: About,
  programs: Programs,
  impact: Impact,
  photos: Photos,
  activities: OngoingActivities,
  contact: Contact,
};

type SectionSetting = { key?: string; visible?: boolean };

/** Homepage sections in the order and visibility chosen in CMS "Site settings". */
export default function HomepageSections() {
  const site = useCmsSection('site');
  const configured = list<SectionSetting>(site.sections).filter((s) => SECTION_COMPONENTS[text(s.key)]);
  const order = configured.length
    ? configured
    : Object.keys(SECTION_COMPONENTS).map((key) => ({ key, visible: true }));

  const seen = new Set<string>();
  return (
    <>
      {order.map((s) => {
        const key = text(s.key);
        if (s.visible === false || seen.has(key)) return null;
        seen.add(key);
        const Section = SECTION_COMPONENTS[key];
        return <Section key={key} />;
      })}
    </>
  );
}
