import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartLink } from '@/components/ui/SmartLink';
import { useFollowLink, VOLUNTEER_HREF } from '@/lib/links';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageUrl, list, telHref, text } from '@/lib/cms/helpers';

type FooterLink = { label?: string; href?: string };

function cleanLinks(value: unknown) {
  return list<FooterLink>(value)
    .map((l) => ({ label: text(l.label), href: text(l.href) }))
    .filter((l) => l.label && l.href);
}

const Footer = () => {
  const { i18n } = useTranslation();
  const footer = useCmsSection('footer');
  const contact = useCmsSection('contact');
  const site = useCmsSection('site');
  const follow = useFollowLink();
  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';

  const f = (key: string) => text(footer[key]);
  const c = (key: string) => text(contact[key]);
  const menuLinks = cleanLinks(footer.menuLinks);
  const connectLinks = cleanLinks(footer.connectLinks);
  const logo = getImageUrl(site, 'logo');
  const footerBg = getImageUrl(footer, 'footer-bg');
  const linkClass = `text-left text-sm text-white/75 hover:text-white transition-colors ${fontClass}`;

  return (
    <footer className="relative mt-16 md:mt-20">
      {(f('ctaTitle') || f('ctaText') || f('ctaButtonText')) && (
        <div className="container-custom relative z-10 px-4 sm:px-6">
          <div className="footer-cta-band mx-auto max-w-5xl px-6 py-8 md:px-10 md:py-10 text-center">
            {f('ctaTitle') && (
              <h2 className={`text-2xl md:text-3xl font-bold text-white mb-3 ${fontClass}`}>{f('ctaTitle')}</h2>
            )}
            {f('ctaText') && (
              <p className={`text-base md:text-lg text-white/90 max-w-2xl mx-auto mb-6 leading-relaxed ${fontClass}`}>
                {f('ctaText')}
              </p>
            )}
            {f('ctaButtonText') && (
              <Button
                size="lg"
                className={`footer-cta-btn rounded-full px-8 font-semibold ${fontClass}`}
                onClick={() => follow(f('ctaButtonLink') || VOLUNTEER_HREF)}
              >
                {f('ctaButtonText')}
                <Users className="ml-2 h-5 w-5" aria-hidden />
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="footer-dark relative -mt-10 md:-mt-12 pt-20 md:pt-24 pb-8 overflow-hidden">
        <img src={footerBg} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" aria-hidden />
        <div className="footer-dark-overlay absolute inset-0" aria-hidden />

        <div className="container-custom relative z-10 section-padding !pt-0 !pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4 space-y-4">
              <img src={logo} alt="" className="h-[4.75rem] w-auto drop-shadow-sm" />
              <p className={`text-base font-bold text-white ${fontClass}`}>{f('name')}</p>
              <p className={`text-sm text-white/75 leading-relaxed max-w-sm ${fontClass}`}>{f('description')}</p>
              {f('legalName') && <p className="text-sm text-white/60">{f('legalName')}</p>}
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className={`text-base font-bold text-white ${fontClass}`}>{f('menuHeading')}</h4>
              <nav className="flex flex-col gap-2.5">
                {menuLinks.map((link) => (
                  <SmartLink key={`${link.label}-${link.href}`} href={link.href} className={linkClass}>
                    {link.label}
                  </SmartLink>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className={`text-base font-bold text-white ${fontClass}`}>{f('connectHeading')}</h4>
              <nav className="flex flex-col gap-2.5">
                {connectLinks.map((link) => (
                  <SmartLink key={`${link.label}-${link.href}`} href={link.href} className={linkClass}>
                    {link.label}
                  </SmartLink>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className={`text-base font-bold text-white ${fontClass}`}>{f('contactHeading')}</h4>
              <ul className={`space-y-3 text-sm text-white/75 ${fontClass}`}>
                {c('usOfficeAddress') && (
                  <li className="flex gap-2">
                    <MapPin className="w-4 h-4 text-white/90 shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-white/90 text-xs mb-0.5">{c('usOfficeTitle')}</p>
                      <span className="whitespace-pre-line">{c('usOfficeAddress')}</span>
                    </div>
                  </li>
                )}
                {c('address') && (
                  <li className="flex gap-2">
                    <MapPin className="w-4 h-4 text-white/90 shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-white/90 text-xs mb-0.5">{c('bangladeshAddressLabel')}</p>
                      <span className="whitespace-pre-line">{c('address')}</span>
                    </div>
                  </li>
                )}
                {c('email') && (
                  <li className="flex gap-2">
                    <Mail className="w-4 h-4 text-white/90 shrink-0 mt-0.5" aria-hidden />
                    <a href={`mailto:${c('email')}`} className="hover:text-white break-all">
                      {c('email')}
                    </a>
                  </li>
                )}
                {c('phone') && (
                  <li className="flex gap-2">
                    <Phone className="w-4 h-4 text-white/90 shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-white/90 text-xs mb-0.5">{c('bangladeshPhoneLabel')}</p>
                      <a href={telHref(c('phone'))} className="hover:text-white">
                        {c('phone')}
                      </a>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-white/55">
            <p className={fontClass}>{f('copyright')}</p>
            <p className={fontClass}>{f('tagline')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
