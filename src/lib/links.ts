import { useLocation, useNavigate } from 'react-router-dom';
import { openVolunteerModal } from '@/hooks/useVolunteerModal';

/**
 * Links entered in the CMS can be:
 *  - "#volunteer"            opens the volunteer form
 *  - "#about" or "/#about"   a section of the home page
 *  - "/gallery"              a page of this site
 *  - "https://…", "mailto:…", "tel:…"  anything else
 */
export const VOLUNTEER_HREF = '#volunteer';

type Kind = 'volunteer' | 'section' | 'route' | 'external';

export function classify(href: string): { kind: Kind; target: string } {
  const h = href.trim();
  if (h === VOLUNTEER_HREF || h === '/#volunteer') return { kind: 'volunteer', target: '' };
  if (h.startsWith('#')) return { kind: 'section', target: h.slice(1) };
  if (h.startsWith('/#')) return { kind: 'section', target: h.slice(2) };
  if (h.startsWith('/')) return { kind: 'route', target: h };
  return { kind: 'external', target: h };
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Returns a function that follows a CMS link (for buttons). */
export function useFollowLink() {
  const navigate = useNavigate();
  const location = useLocation();

  return (href: string) => {
    const { kind, target } = classify(href);
    if (kind === 'volunteer') openVolunteerModal();
    else if (kind === 'section') {
      if (location.pathname === '/' || location.pathname.startsWith('/preview')) scrollToId(target);
      else navigate(`/#${target}`);
    } else if (kind === 'route') navigate(target);
    else if (target) window.open(target, /^https?:/.test(target) ? '_blank' : '_self', 'noopener');
  };
}

