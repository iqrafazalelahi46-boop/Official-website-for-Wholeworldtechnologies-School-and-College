import React, { useState } from 'react';
import { Menu, X, Lock, Mail, Phone, MapPin } from 'lucide-react';
import { useData } from '../lib/dataContext';
import {
  buildWhatsAppUrl,
  isPlaceholderValue,
  safeExternalUrl,
} from '../lib/validation';
import type { PageRoute } from '../lib/types';
import {
  CrestMark,
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './SocialIcons';
import { PWAInstallButton } from './DesktopSaver';

interface LayoutProps {
  route: PageRoute;
  onNavigate: (route: PageRoute, itemId?: string) => void;
  children: React.ReactNode;
}

const PRIMARY_NAV: { id: PageRoute; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
];

const ALL_PAGES: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'news', label: 'News & Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'social', label: 'Social Hub' },
  { id: 'contact', label: 'Contact' },
];

export function Layout({ route, onNavigate, children }: LayoutProps) {
  const { settings } = useData();
  const [menuOpen, setMenuOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );
  const igUrl = safeExternalUrl(settings.instagramUrl);
  const ytUrl = safeExternalUrl(settings.youtubeUrl);
  const fbUrl = safeExternalUrl(settings.facebookUrl);

  const navigate = (target: PageRoute) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  const renderSocialIconLink = (
    label: string,
    href: string | null,
    icon: React.ReactNode,
    toneClass: string
  ) => {
    if (href) {
      return (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors ${toneClass}`}
        >
          {icon}
        </a>
      );
    }
    return (
      <button
        key={label}
        type="button"
        onClick={() => navigate('social')}
        aria-label={`${label} (configure in Social Hub)`}
        title={`${label} — link placeholder`}
        className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${toneClass}`}
      >
        {icon}
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to main content
      </a>

      {/* Sticky Header — Single Row, Clean 3-Zone Contract + Requested 4 Social Icons */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Crest + Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Wholeworldtechnologies School and College Home"
          >
            <CrestMark className="w-8 h-8 shrink-0" />
            <span className="font-serif-display font-semibold text-base sm:text-lg text-navy tracking-tight">
              Wholeworldtechnologies
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-muted"
          >
            {PRIMARY_NAV.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-navy border-gold font-semibold'
                      : 'border-transparent hover:text-navy hover:border-line-strong'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 4 Social Icons + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1 pr-2 border-r border-line">
              {renderSocialIconLink(
                'WhatsApp',
                waUrl,
                <WhatsAppIcon className="w-4 h-4" />,
                'text-navy/70 hover:text-navy hover:bg-canvas'
              )}
              {renderSocialIconLink(
                'Instagram',
                igUrl,
                <InstagramIcon className="w-4 h-4" />,
                'text-navy/70 hover:text-navy hover:bg-canvas'
              )}
              {renderSocialIconLink(
                'YouTube',
                ytUrl,
                <YouTubeIcon className="w-4 h-4" />,
                'text-navy/70 hover:text-navy hover:bg-canvas'
              )}
              {renderSocialIconLink(
                'Facebook',
                fbUrl,
                <FacebookIcon className="w-4 h-4" />,
                'text-navy/70 hover:text-navy hover:bg-canvas'
              )}
            </div>

            <PWAInstallButton variant="header" />

            <button
              type="button"
              onClick={() => navigate('admin')}
              aria-label="Admin Panel"
              title="Open Admin Panel"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route === 'admin'
                  ? 'border-gold bg-gold-tint text-navy'
                  : 'border-line-strong text-navy hover:border-navy hover:bg-canvas'
              }`}
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Admin
            </button>

            <button
              type="button"
              onClick={() => navigate('admissions')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-md bg-navy text-white hover:bg-navy-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply Now
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-navy hover:bg-canvas transition-colors lg:hidden cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-line bg-white px-4 pt-3 pb-5 shadow-lg">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1 mb-4">
              {ALL_PAGES.map((item) => {
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-gold-tint text-navy font-semibold'
                        : 'text-ink-muted hover:bg-canvas hover:text-navy'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => navigate('privacy')}
                className="text-left px-3 py-2.5 rounded-md text-sm font-medium text-ink-muted hover:bg-canvas hover:text-navy cursor-pointer"
              >
                Privacy Policy
              </button>
            </nav>

            <div className="flex items-center justify-between pt-3 border-t border-line">
              <div className="flex items-center gap-1.5">
                {renderSocialIconLink(
                  'WhatsApp',
                  waUrl,
                  <WhatsAppIcon className="w-4 h-4" />,
                  'text-navy hover:bg-canvas'
                )}
                {renderSocialIconLink(
                  'Instagram',
                  igUrl,
                  <InstagramIcon className="w-4 h-4" />,
                  'text-navy hover:bg-canvas'
                )}
                {renderSocialIconLink(
                  'YouTube',
                  ytUrl,
                  <YouTubeIcon className="w-4 h-4" />,
                  'text-navy hover:bg-canvas'
                )}
                {renderSocialIconLink(
                  'Facebook',
                  fbUrl,
                  <FacebookIcon className="w-4 h-4" />,
                  'text-navy hover:bg-canvas'
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <PWAInstallButton variant="drawer" />
                <button
                  type="button"
                  onClick={() => navigate('admin')}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-muted hover:text-navy cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => navigate('admissions')}
                  className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-md bg-navy text-white hover:bg-navy-soft cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Institutional Footer */}
      <footer className="bg-navy text-white border-t border-navy-soft mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand & Description */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <CrestMark className="w-9 h-9 shrink-0" />
                <div>
                  <p className="font-serif-display font-semibold text-base text-white leading-tight">
                    Wholeworldtechnologies
                  </p>
                  <p className="text-xs text-white/70">School and College</p>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed max-w-xs">
                {settings.tagline}
              </p>
              <div className="flex items-center gap-2 pt-1">
                {renderSocialIconLink(
                  'WhatsApp',
                  waUrl,
                  <WhatsAppIcon className="w-4 h-4" />,
                  'text-white/80 hover:text-gold-bright hover:bg-white/10'
                )}
                {renderSocialIconLink(
                  'Instagram',
                  igUrl,
                  <InstagramIcon className="w-4 h-4" />,
                  'text-white/80 hover:text-gold-bright hover:bg-white/10'
                )}
                {renderSocialIconLink(
                  'YouTube',
                  ytUrl,
                  <YouTubeIcon className="w-4 h-4" />,
                  'text-white/80 hover:text-gold-bright hover:bg-white/10'
                )}
                {renderSocialIconLink(
                  'Facebook',
                  fbUrl,
                  <FacebookIcon className="w-4 h-4" />,
                  'text-white/80 hover:text-gold-bright hover:bg-white/10'
                )}
              </div>
            </div>

            {/* Explore Links */}
            <div>
              <h2 className="text-sm font-semibold text-gold-bright mb-4 font-sans">
                Explore
              </h2>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <button type="button" onClick={() => navigate('about')} className="hover:text-white transition-colors cursor-pointer">
                    About the Institution
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('academics')} className="hover:text-white transition-colors cursor-pointer">
                    School &amp; College Academics
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('faculty')} className="hover:text-white transition-colors cursor-pointer">
                    Faculty Directory
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('gallery')} className="hover:text-white transition-colors cursor-pointer">
                    Campus Gallery
                  </button>
                </li>
              </ul>
            </div>

            {/* Admissions & Community */}
            <div>
              <h2 className="text-sm font-semibold text-gold-bright mb-4 font-sans">
                Admissions &amp; Updates
              </h2>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <button type="button" onClick={() => navigate('admissions')} className="hover:text-white transition-colors cursor-pointer">
                    Apply &amp; Enquiry Form
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('news')} className="hover:text-white transition-colors cursor-pointer">
                    News &amp; Events Calendar
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('social')} className="hover:text-white transition-colors cursor-pointer">
                    Social Media Hub
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                    Contact &amp; Location
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Placeholders / Details */}
            <div>
              <h2 className="text-sm font-semibold text-gold-bright mb-4 font-sans">
                Campus Contact
              </h2>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-gold-bright shrink-0 mt-0.5" aria-hidden="true" />
                  <span className={isPlaceholderValue(settings.phone) ? 'text-white/60 italic' : ''}>
                    {settings.phone}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-gold-bright shrink-0 mt-0.5" aria-hidden="true" />
                  <span className={isPlaceholderValue(settings.email) ? 'text-white/60 italic break-all' : 'break-all'}>
                    {settings.email}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-bright shrink-0 mt-0.5" aria-hidden="true" />
                  <span className={isPlaceholderValue(settings.address) ? 'text-white/60 italic' : ''}>
                    {settings.address}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>
              &copy; {new Date().getFullYear()} {settings.institutionName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <PWAInstallButton variant="footer" />
              <button
                type="button"
                onClick={() => navigate('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy &amp; Media Consent
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-1.5 hover:text-gold-bright transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                Admin Panel
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact, unobtrusive, accessible on every page) */}
      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Admissions on WhatsApp"
          title="Chat with Admissions on WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#168C46] hover:bg-[#12753A] text-white px-4 py-3 rounded-full shadow-lg transition-colors text-sm font-medium"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Admissions</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => navigate('social')}
          aria-label="Configure WhatsApp Admissions number in Social Hub"
          title="WhatsApp Admissions (add number in Admin Settings)"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-navy hover:bg-navy-soft text-white border border-gold/50 px-4 py-3 rounded-full shadow-lg transition-colors text-sm font-medium cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 text-gold-bright" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      )}
    </div>
  );
}
