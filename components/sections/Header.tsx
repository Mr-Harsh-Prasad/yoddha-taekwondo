'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  TUNNEL_STATE_EVENT,
  requestTunnelJump,
  type TunnelStateDetail,
} from '@/components/tunnel/tunnel-config';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { id: 'programs', label: 'Programs', href: '#programs' },
  { id: 'anatomy', label: 'Technique', href: '#anatomy' },
  { id: 'journey', label: 'Belts', href: '#journey' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'location', label: 'Location', href: '#location' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

const END_SECTION_IDS = ['location', 'faq'] as const;

/**
 * Header — adaptive floating navigation pill synchronized with the Depth-Zoom Tunnel.
 * - Uses `TUNNEL_STATE_EVENT` for instant light/dark contrast switching on Manifesto.
 * - Routes in-page jumps via `requestTunnelJump` so clicking nav links lands exactly on focal stops.
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [onLightSection, setOnLightSection] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onTunnelState = (event: Event) => {
      const detail = (event as CustomEvent<TunnelStateDetail>).detail;
      if (!detail) return;
      if (detail.inTunnel) {
        setOnLightSection(detail.theme === 'light');
        if (detail.activeId === 'programs-2') {
          setActiveSection('programs');
        } else {
          setActiveSection(detail.activeId);
        }
      } else {
        setOnLightSection(false);
      }
    };

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!isHome) return;

      // Detect active natural end-section when scrolled past the tunnel
      const probeY = Math.min(window.innerHeight * 0.4, 320);
      for (const id of END_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setActiveSection(id);
          setOnLightSection(false);
          break;
        }
      }
    };

    window.addEventListener(TUNNEL_STATE_EVENT, onTunnelState);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener(TUNNEL_STATE_EVENT, onTunnelState);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;

    const menuButton = menuButtonRef.current;
    document.documentElement.dataset.scrollLock = 'true';
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      delete document.documentElement.dataset.scrollLock;
      menuButton?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileOpen(false);
    if (!isHome) return;
    e.preventDefault();
    requestTunnelJump(id);
  };

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  const containerStyle = cn(
    'mx-auto flex h-12 sm:h-14 max-w-[1440px] items-center justify-between gap-4 rounded-full border px-4 pr-2 sm:pl-6 sm:pr-2.5 transition-colors duration-300',
    onLightSection
      ? 'border-[#29283C]/15 bg-[#FBF9F2]/90 text-[#29283C] shadow-[0_14px_38px_-24px_rgba(41,40,60,0.45)] backdrop-blur-md'
      : 'border-[#FBF9F2]/12 bg-[#1D1B2E]/84 text-[#FBF9F2] shadow-[0_14px_38px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md'
  );

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-[58] px-3 transition-[padding] duration-200 sm:px-5 lg:px-8',
          scrolled ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-4'
        )}
      >
        <div className={containerStyle}>
          {/* Brand wordmark */}
          <Link
            href={isHome ? '#top' : '/'}
            onClick={(e) => handleNavClick(e, 'top')}
            aria-label="Yoddha Taekwondo Academy — home"
            className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99BEA]"
          >
            <span className="font-display text-2xl font-bold uppercase leading-none tracking-[0.04em]">
              Yoddha
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'hidden flex-col gap-[2px] border-l pl-2.5 font-mono-tech text-[8px] uppercase leading-none tracking-[0.18em] sm:flex',
                onLightSection
                  ? 'border-[#29283C]/18 text-[#29283C]/65'
                  : 'border-[#FBF9F2]/18 text-[#B9B4CE]'
              )}
            >
              <span>Taekwondo</span>
              <span>Academy</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const linkColor = onLightSection
                ? isActive
                  ? 'text-[#29283C]'
                  : 'text-[#29283C]/70 hover:text-[#29283C]'
                : isActive
                  ? 'text-[#FBF9F2]'
                  : 'text-[#B9B4CE] hover:text-[#FBF9F2]';
              return (
                <Link
                  key={link.href}
                  href={resolveHref(link.href)}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-200',
                    linkColor
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#A99BEA]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="group hidden h-9 items-center gap-1.5 rounded-full bg-[#A99BEA] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#151422] transition-colors duration-200 hover:bg-[#F4E7A1] sm:inline-flex sm:h-10 sm:px-5"
            >
              Book Trial
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className={cn(
                'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200 sm:h-10 sm:w-10 lg:hidden',
                onLightSection
                  ? 'border-[#29283C]/18 text-[#29283C] hover:bg-[#29283C] hover:text-[#FBF9F2]'
                  : 'border-[#FBF9F2]/18 text-[#FBF9F2] hover:bg-[#FBF9F2] hover:text-[#151422]'
              )}
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[90] flex flex-col bg-[#151422] text-[#FBF9F2] lg:hidden"
        >
          <div className="flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6">
            <span className="flex items-center gap-2.5">
              <span className="font-display text-2xl font-bold uppercase tracking-[0.04em]">
                Yoddha
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#B9B4CE]">
                Taekwondo Academy
              </span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF9F2]/20 text-[#FBF9F2] transition-colors hover:bg-[#FBF9F2] hover:text-[#151422]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex flex-1 flex-col justify-center gap-1 px-5 py-6 sm:px-8"
          >
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                onClick={(e) => handleNavClick(e, link.id)}
                className="group flex items-baseline justify-between gap-4 border-b border-[#FBF9F2]/10 py-3.5 transition-colors hover:text-[#A99BEA]"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#A99BEA]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl font-bold uppercase tracking-[0.01em] sm:text-4xl">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#B9B4CE] group-hover:text-[#F4E7A1]"
                />
              </Link>
            ))}

            <div className="mt-8 flex flex-col gap-4">
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A99BEA] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#151422] transition-colors hover:bg-[#F4E7A1]"
              >
                Book a Trial Session
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="font-mono-tech text-[10px] uppercase leading-relaxed tracking-[0.18em] text-[#B9B4CE]">
                Polo Field Indoor Hall · Laheriasarai, Darbhanga
                <br />
                Mon – Sat · 4:00 PM – 6:30 PM IST
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
