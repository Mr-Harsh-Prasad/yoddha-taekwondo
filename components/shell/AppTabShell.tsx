'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, CalendarCheck, Flame, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
const YoddhaScrollView = dynamic(
  () => import('@/components/home/YoddhaScrollView'),
  { ssr: false }
);
const TaekwondoView = dynamic(
  () => import('@/components/taekwondo/TaekwondoView').then((mod) => mod.TaekwondoView),
  { ssr: false }
);
const BookingView = dynamic(
  () => import('@/components/booking/BookingView').then((mod) => mod.BookingView),
  { ssr: false }
);
import YoddhaIntro from '@/components/opening/YoddhaIntro';
import { Snowfall } from '@/components/effects/Snowfall';
import { cn } from '@/lib/utils';
import { DICTIONARY } from '@/config/translations';

export type TabKey = 'taekwondo' | 'home' | 'booking';

const TAB_ORDER: readonly TabKey[] = ['taekwondo', 'home', 'booking'] as const;

const TAB_META: Record<
  TabKey,
  { path: string; label: string; title: string; description: string }
> = {
  taekwondo: {
    path: '/taekwondo',
    label: 'Taekwondo',
    title: 'Taekwondo Guide, Belts & Tenets | Yoddha Taekwondo Academy',
    description:
      'Explore Yoddha Taekwondo Academy programs, belt progression (White to Black), five Korean tenets, kick technique anatomy, and evening class flow in Darbhanga.',
  },
  home: {
    path: '/',
    label: 'Yoddha',
    title: 'Yoddha Taekwondo Academy | Taekwondo Classes in Laheriasarai, Darbhanga',
    description: SITE_CONFIG.description,
  },
  booking: {
    path: '/booking',
    label: 'Booking',
    title: 'Book a Trial Session | Yoddha Taekwondo Academy',
    description:
      'Enquire about a trial or training session at Yoddha Taekwondo Academy, Polo Field Indoor Hall, Laheriasarai, Darbhanga. Evening batches Mon–Sat, 4:00 PM – 6:30 PM IST.',
  },
};

const EDGE_DEAD_ZONE_PX = 36;
const SWIPE_THRESHOLD_PX = 56;

function pathToTab(pathname: string | null): TabKey {
  if (pathname?.startsWith('/taekwondo')) return 'taekwondo';
  if (pathname?.startsWith('/booking')) return 'booking';
  return 'home';
}

function isSwipeBlockedTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (
    target.closest(
      'input, textarea, select, button, a, label, iframe, [contenteditable="true"], [role="dialog"], [data-no-tab-swipe], [data-carousel], [data-map]'
    )
  ) {
    return true;
  }

  let el: Element | null = target;
  while (el) {
    if (el instanceof HTMLElement && el.scrollWidth > el.clientWidth + 1) {
      const overflowX = window.getComputedStyle(el).overflowX;
      if (overflowX === 'auto' || overflowX === 'scroll') {
        return true;
      }
    }
    el = el.parentElement;
  }

  return false;
}

function isInputElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function AppTabShell() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<TabKey>(() => pathToTab(pathname));
  const [inputFocused, setInputFocused] = useState(false);

  const { lang, toggleLang } = useLanguage();

  const homeScrollRef = useRef<HTMLDivElement | null>(null);
  const taekwondoScrollRef = useRef<HTMLDivElement | null>(null);
  const bookingScrollRef = useRef<HTMLDivElement | null>(null);

  const swipeRef = useRef<{
    startX: number;
    startY: number;
    blocked: boolean;
  } | null>(null);

  // Sync URL + document title/description when switching tabs
  const navigateTab = useCallback(
    (next: TabKey, pushHistory = true) => {
      setActiveTab((prev) => {
        if (prev === next) return prev;
        return next;
      });

      const meta = TAB_META[next];
      if (typeof document !== 'undefined') {
        document.title = meta.title;
        let descTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        if (!descTag) {
          descTag = document.createElement('meta');
          descTag.name = 'description';
          document.head.appendChild(descTag);
        }
        descTag.content = meta.description;
      }

      if (pushHistory && typeof window !== 'undefined' && window.location.pathname !== meta.path) {
        window.history.pushState({ tab: next }, '', meta.path);
      }
    },
    []
  );

  // Follow browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      navigateTab(pathToTab(window.location.pathname), false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [navigateTab]);

  // Sync external Next.js pathname changes (e.g. clicking <Link href="/">)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveTab(pathToTab(pathname));
  }

  // Hide floating island when any input is focused (mobile Android keyboard)
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      if (isInputElement(e.target)) setInputFocused(true);
    };
    const onFocusOut = (e: FocusEvent) => {
      if (isInputElement(e.target)) {
        window.setTimeout(() => {
          setInputFocused(isInputElement(document.activeElement));
        }, 60);
      }
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  // Touch swipe between tabs (36px edge dead-zone; skips interactive controls/maps/modals)
  const onTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      swipeRef.current = null;
      return;
    }
    const touch = e.touches[0];
    const inEdgeZone =
      touch.clientX < EDGE_DEAD_ZONE_PX ||
      touch.clientX > window.innerWidth - EDGE_DEAD_ZONE_PX;

    swipeRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      blocked: inEdgeZone || isSwipeBlockedTarget(e.target),
    };
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = swipeRef.current;
      swipeRef.current = null;
      if (!start || start.blocked || e.changedTouches.length !== 1) return;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.startX;
      const dy = touch.clientY - start.startY;

      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.4) return;

      const currentIdx = TAB_ORDER.indexOf(activeTab);
      if (dx < 0 && currentIdx < TAB_ORDER.length - 1) {
        navigateTab(TAB_ORDER[currentIdx + 1]);
      } else if (dx > 0 && currentIdx > 0) {
        navigateTab(TAB_ORDER[currentIdx - 1]);
      }
    },
    [activeTab, navigateTab]
  );

  const activeIndex = TAB_ORDER.indexOf(activeTab);

  // Maps YoddhaScrollView path strings to TabKey for the 3-tab shell
  const handleYoddhaNavigate = useCallback(
    (path: '/' | '/taekwondo' | '/booking') => {
      const tab = path === '/' ? 'home' : path === '/taekwondo' ? 'taekwondo' : 'booking';
      navigateTab(tab);
    },
    [navigateTab]
  );

  return (
    <div
      className="fixed inset-0 h-[100dvh] w-full overflow-hidden bg-[#151422]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Horizontal 3-tab translate3d track */}
      <div
        className="flex h-full w-full transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{
          transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
        }}
      >
        {/* Tab 0 (Left): /taekwondo — Normal Scroll (Cream / Rose Pink / Silver + Snowfall) */}
        <section
          ref={taekwondoScrollRef}
          aria-label="Taekwondo Guide"
          aria-hidden={activeTab !== 'taekwondo'}
          className={cn(
            'relative h-[100dvh] w-full shrink-0 overflow-y-auto overscroll-y-contain bg-[#FDF8F3]',
            activeTab === 'taekwondo' ? 'pointer-events-auto' : 'pointer-events-none'
          )}
        >
          <Snowfall />
          <div className="relative z-10">
            <TaekwondoView />
          </div>
        </section>

        {/* Tab 1 (Center, Default): / — Kinetic Editorial Vertical Scroll (YoddhaScrollView) */}
        <section
          ref={homeScrollRef}
          aria-label="Yoddha Taekwondo Academy Home"
          aria-hidden={activeTab !== 'home'}
          className={cn(
            'h-[100dvh] w-full shrink-0 overflow-y-auto overscroll-y-contain',
            activeTab === 'home' ? 'pointer-events-auto' : 'pointer-events-none'
          )}
        >
          <YoddhaScrollView
            scrollerRef={homeScrollRef}
            onNavigateTab={handleYoddhaNavigate}
          />
        </section>

        {/* Tab 2 (Right): /booking — Normal Scroll (Cream / Rose Pink / Silver + Snowfall) */}
        <section
          ref={bookingScrollRef}
          aria-label="Book a Trial Session"
          aria-hidden={activeTab !== 'booking'}
          className={cn(
            'relative h-[100dvh] w-full shrink-0 overflow-y-auto overscroll-y-contain bg-[#FDF8F3]',
            activeTab === 'booking' ? 'pointer-events-auto' : 'pointer-events-none'
          )}
        >
          <Snowfall />
          <div className="relative z-10">
            <BookingView />
          </div>
        </section>
      </div>

      {/* Opening preloader (plays once per session) */}
      <YoddhaIntro />

      {/* Upper-right Compact Language Toggle (EN | हिं) */}
      <button
        type="button"
        data-lang-toggle="true"
        data-no-tab-swipe="true"
        onClick={() => {
          toggleLang();
        }}
        aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
        className={cn(
          'fixed right-3 top-3 z-40 inline-flex min-h-[44px] h-11 items-center gap-1.5 rounded-full border px-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm transition-colors duration-200 sm:right-4 sm:top-4',
          lang === 'hi' ? 'py-1 leading-normal' : 'leading-none',
          activeTab === 'home'
            ? 'border-[#0F172A]/18 bg-white/85 text-[#0F172A] shadow-sm'
            : 'border-[#E2E8F0] bg-[#FDF8F3]/95 text-[#881337] shadow-sm'
        )}
      >
        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">
          {lang === 'en' ? 'EN | हिं' : 'हिं | EN'}
        </span>
        <span className="sm:hidden">{lang === 'en' ? 'EN | हिं' : 'हिं | EN'}</span>
      </button>

      {/* Bottom Center Floating Island */}
      <nav
        aria-label="Main tabs"
        data-no-tab-swipe="true"
        className={cn(
          'fixed bottom-3 left-1/2 z-[110] -translate-x-1/2 pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-200 sm:bottom-4',
          inputFocused
            ? 'pointer-events-none translate-y-6 opacity-0'
            : 'translate-y-0 opacity-100'
        )}
      >
        <div className="flex items-center gap-1 rounded-full border border-[#FBF9F2]/16 bg-[#1D1B2E]/90 p-1.5 shadow-[0_16px_42px_-16px_rgba(0,0,0,0.85)] backdrop-blur-lg">
          {TAB_ORDER.map((tab) => {
            const isActive = activeTab === tab;
            const meta = TAB_META[tab];
            const Icon =
              tab === 'taekwondo'
                ? BookOpen
                : tab === 'booking'
                  ? CalendarCheck
                  : Flame;

            return (
              <button
                key={tab}
                type="button"
                data-tab-nav="true"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => navigateTab(tab)}
                className={cn(
                  'inline-flex min-h-[44px] h-11 items-center gap-1.5 rounded-full px-3.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-4 sm:text-[11px]',
                  lang === 'hi' ? 'py-1 leading-normal' : 'leading-none',
                  isActive
                    ? 'bg-[#A99BEA] text-[#151422]'
                    : 'text-[#BDB9D2] hover:bg-[#FBF9F2]/8 hover:text-[#FBF9F2]'
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'hi' ? (tab === 'taekwondo' ? 'ताइक्वांडो' : tab === 'home' ? 'योद्धा' : 'बुकिंग') : meta.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
