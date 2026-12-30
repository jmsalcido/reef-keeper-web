import { useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { APP_STORE_URL } from '../config';
import { AppleGlyph } from './AppStoreButton';

/**
 * Sticky translucent site header.
 * On the landing page the section links are in-page hash anchors; elsewhere
 * they route back to the landing page and then scroll to the section.
 */
export function Nav({ variant = 'landing' }: { variant?: 'landing' | 'inner' }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const onLanding = variant === 'landing';

  const sectionLink = (hash: string, label: string) =>
    onLanding ? (
      <a
        href={`#${hash}`}
        style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-body)' }}
      >
        {label}
      </a>
    ) : (
      <Link
        to="/"
        hash={hash}
        style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-body)' }}
      >
        {label}
      </Link>
    );

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(251,249,246,.92)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border-divider)',
      }}
    >
      <nav
        className="rk-nav"
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: '12px clamp(20px, 4vw, 48px)',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <Link to="/" aria-label="ReefKeeper home" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo-mark.svg" alt="" width={36} height={36} />
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>
            ReefKeeper
          </span>
        </Link>
        <div
          className="rk-nav-sections"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && open) {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          <button
            type="button"
            ref={toggle}
            className="rk-nav-toggle"
            aria-expanded={open}
            aria-controls="site-sections"
            onClick={(event) => {
              event.currentTarget.focus();
              setOpen(!open);
            }}
          >
            Menu
          </button>
          <div id="site-sections" className="rk-nav-links" onClick={() => setOpen(false)}>
            {sectionLink('log', 'iPhone')}
            {sectionLink('mac', 'Mac')}
            {sectionLink('pricing', 'Pricing')}
            {sectionLink('tools', 'Free tools')}
            <Link
              to="/blog"
              style={{
                fontSize: 14.5,
                fontWeight: onLanding ? 600 : 700,
                color: onLanding ? 'var(--text-body)' : 'var(--teal-600)',
              }}
            >
              Blog
            </Link>
          </div>
        </div>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            justifySelf: 'end',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            background: 'var(--action-primary)',
            color: '#fff',
            padding: '9px 16px 9px 14px',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <AppleGlyph size={18} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Download</span>
        </a>
      </nav>
    </header>
  );
}
