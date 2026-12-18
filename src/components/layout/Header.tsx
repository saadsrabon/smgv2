import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe, UserPlus } from 'lucide-react';
import VolunteerModal from '@/components/ui/VolunteerModal';
import { SmartLink } from '@/components/ui/SmartLink';
import { useFollowLink, VOLUNTEER_HREF } from '@/lib/links';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { getImageUrl, list, text } from '@/lib/cms/helpers';

type NavItem = { label?: string; href?: string };

const Header = () => {
  const { i18n } = useTranslation();
  const header = useCmsSection('header');
  const site = useCmsSection('site');
  const follow = useFollowLink();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenVolunteer = () => setIsVolunteerModalOpen(true);
    window.addEventListener('volunteer:open', handleOpenVolunteer);
    return () => window.removeEventListener('volunteer:open', handleOpenVolunteer);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'bn' : 'en';
    i18n.changeLanguage(newLang);
  };

  const fontClass = i18n.language === 'bn' ? 'font-bengali' : 'font-english';
  const logo = getImageUrl(site, 'logo');
  const logoAlt = text(site.logoAlt);
  const volunteerText = text(header.volunteerButtonText);
  const volunteerLink = text(header.volunteerButtonLink) || VOLUNTEER_HREF;
  const languageToggleText = text(header.languageToggleText) || (i18n.language === 'en' ? 'বাংলা' : 'English');

  const navigation = list<NavItem>(header.navItems)
    .map((item) => ({ name: text(item.label), href: text(item.href) }))
    .filter((item) => item.name && item.href);

  const openVolunteer = () => {
    if (volunteerLink === VOLUNTEER_HREF) setIsVolunteerModalOpen(true);
    else follow(volunteerLink);
  };

  return (
    <header className="fixed top-0 w-full bg-light-bg/98 border-b border-light-border z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between min-h-[5.25rem] h-[5.25rem]">
          <Link to="/" className="flex items-center shrink-0" aria-label={logoAlt}>
            <img src={logo} alt={logoAlt} className="h-[4.75rem] w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <SmartLink
                key={`${item.name}-${item.href}`}
                href={item.href}
                className={`text-light-text hover:text-primary transition-colors font-medium relative group ${fontClass}`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </SmartLink>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center space-x-2 border-light-border hover:bg-primary/10"
            >
              <Globe className="w-4 h-4" />
              <span>{languageToggleText}</span>
            </Button>

            {volunteerText && (
              <Button size="sm" onClick={openVolunteer} className="btn-primary hidden md:flex items-center space-x-2">
                <UserPlus className="w-4 h-4" />
                <span className={fontClass}>{volunteerText}</span>
              </Button>
            )}

            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden border-t border-light-border">
            <nav className="py-4 space-y-4">
              {navigation.map((item) => (
                <SmartLink
                  key={`${item.name}-${item.href}`}
                  href={item.href}
                  className={`block text-light-text hover:text-primary transition-colors font-medium py-2 ${fontClass}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </SmartLink>
              ))}
              {volunteerText && (
                <div className="pt-4 border-t border-light-border">
                  <Button
                    onClick={() => {
                      setIsMenuOpen(false);
                      openVolunteer();
                    }}
                    className="btn-primary w-full flex items-center justify-center space-x-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span className={fontClass}>{volunteerText}</span>
                  </Button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>

      <VolunteerModal isOpen={isVolunteerModalOpen} onClose={() => setIsVolunteerModalOpen(false)} />
    </header>
  );
};

export default Header;
