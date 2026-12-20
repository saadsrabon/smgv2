import type { ReactNode, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { classify, useFollowLink } from '@/lib/links';

export function SmartLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const follow = useFollowLink();
  const { kind, target } = classify(href);

  if (kind === 'route') {
    return (
      <Link to={target} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (kind === 'external') {
    const isWeb = /^https?:/.test(target);
    return (
      <a href={target} className={className} onClick={onClick} {...(isWeb ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent) => {
    e.preventDefault();
    onClick?.();
    follow(href);
  };

  return (
    <a href={kind === 'section' ? `/#${target}` : href} className={className} onClick={handle}>
      {children}
    </a>
  );
}
