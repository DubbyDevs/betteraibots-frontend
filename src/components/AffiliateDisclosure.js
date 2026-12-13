import React from 'react';
import { Link } from 'react-router-dom';

export default function AffiliateDisclosure({ variant = 'inline', className = '' }) {
  if (variant === 'footer') {
    return (
      <div className={`site-footer__disclosure ${className}`.trim()} role="note" aria-label="Affiliate disclosure">
        <p className="site-footer__disclosure-text">
          <strong>Affiliate Disclosure:</strong> BetterAiBots.com includes affiliate and partner links throughout the site. If you sign up or purchase through these links, we may earn a commission at no additional cost to you.{' '}
          <Link to="/legal" className="site-footer__disclosure-link">
            Full disclosure
          </Link>
        </p>
      </div>
    );
  }

  return (
    <p className={`baib-disclosure ${className}`.trim()} role="note" aria-label="Affiliate disclosure">
      <strong>Disclosure:</strong> This page may contain affiliate or partner links. If you sign up through them, we may earn a commission at no extra cost to you.{' '}
      <Link to="/legal" className="baib-disclosure__link">
        Learn more
      </Link>
    </p>
  );
}
