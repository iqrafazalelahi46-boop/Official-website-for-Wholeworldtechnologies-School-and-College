import React from 'react';
import { ExternalLink, Settings } from 'lucide-react';
import { useData } from '../lib/dataContext';
import {
  buildWhatsAppUrl,
  extractYouTubeId,
  safeExternalUrl,
} from '../lib/validation';
import type { PageRoute } from '../lib/types';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/SocialIcons';
import { CampusVideoReel } from '../components/CampusVideoReel';

export function SocialHubPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const { settings } = useData();

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );
  const waChannelUrl = safeExternalUrl(settings.whatsappChannelUrl);
  const igUrl = safeExternalUrl(settings.instagramUrl);
  const ytUrl = safeExternalUrl(settings.youtubeUrl);
  const ytId = extractYouTubeId(settings.youtubeVideoId || '');
  const fbUrl = safeExternalUrl(settings.facebookUrl);

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
              Official Community Channels
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
              Social Media Hub
            </h1>
            <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
              Connect with Wholeworldtechnologies School and College on WhatsApp, Instagram, YouTube, and Facebook. Configure your live links and featured YouTube video ID inside Admin Settings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="self-start sm:self-end inline-flex items-center gap-2 border border-white/35 hover:border-white text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            Configure Links
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        {/* WhatsApp Block */}
        <section className="bg-white border border-line rounded-xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#168C46]">
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp Admissions &amp; Channel
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy">
              Direct Messaging &amp; Instant Notices
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Start a direct WhatsApp chat with a pre-filled admission message, or join our official WhatsApp Channel for important reminders and updates. Enter your international digits-only number (for example, 923001234567) in Admin Settings.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#168C46] hover:bg-[#12753A] text-white px-5 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="px-4 py-3 rounded-md bg-gold-tint border border-dashed border-[#D8BE82] text-sm text-[#6B4F14]">
                WhatsApp Number Placeholder — add digits-only number in Admin Settings.
              </div>
            )}

            {waChannelUrl ? (
              <a
                href={waChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                Join our WhatsApp Channel
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="px-4 py-3 rounded-md bg-canvas border border-dashed border-line-strong text-sm text-ink-muted">
                WhatsApp Channel URL Placeholder — add channel link in Admin Settings.
              </div>
            )}
          </div>
        </section>

        {/* Instagram & Facebook Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Instagram */}
          <section className="bg-white border border-line rounded-xl p-7 space-y-5 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy mb-2">
                  <InstagramIcon className="w-5 h-5" />
                  Instagram
                </div>
                <h2 className="font-serif-display text-2xl font-semibold text-navy">
                  Selected Posts Showcase
                </h2>
                <p className="text-xs text-ink-muted mt-1">{settings.instagramHandle}</p>
              </div>
              {igUrl && (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-navy text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-navy-soft whitespace-nowrap shrink-0"
                >
                  Open Profile
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((slot) => (
                <div
                  key={slot}
                  className="aspect-square rounded-lg bg-canvas border border-dashed border-line-strong flex items-center justify-center p-2 text-center"
                >
                  <span className="text-[11px] text-ink-muted leading-tight">
                    Instagram Post Slot {slot}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-ink-muted leading-relaxed mt-auto">
              Live Instagram grids require an approved Meta/Instagram widget or embedded post URLs. Replace these slots once your official account posts are ready.
            </p>
          </section>

          {/* Facebook */}
          <section className="bg-white border border-line rounded-xl p-7 space-y-5 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] mb-2">
                  <FacebookIcon className="w-5 h-5" />
                  Facebook
                </div>
                <h2 className="font-serif-display text-2xl font-semibold text-navy">
                  Official Page Feed
                </h2>
              </div>
              {fbUrl && (
                <a
                  href={fbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#1D4ED8] text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  Follow Page
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {fbUrl ? (
              <div className="flex-1 min-h-[280px] rounded-lg border border-line overflow-hidden bg-canvas">
                <iframe
                  title="Official Facebook Page"
                  src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
                    fbUrl
                  )}&tabs=timeline&width=500&height=340&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`}
                  className="w-full h-[340px] border-0"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            ) : (
              <div className="flex-1 min-h-[260px] rounded-lg border border-dashed border-line-strong bg-canvas flex flex-col items-center justify-center p-6 text-center space-y-2">
                <FacebookIcon className="w-8 h-8 text-navy/30" />
                <p className="text-sm font-medium text-navy">
                  Facebook Page Feed Placeholder
                </p>
                <p className="text-xs text-ink-muted max-w-xs leading-relaxed">
                  Add your official Facebook Page URL in Admin Settings to enable the embedded feed and Follow button.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* YouTube Block */}
        <section className="bg-white border border-line rounded-xl p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C] mb-1">
                <YouTubeIcon className="w-5 h-5" />
                YouTube Channel
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy">
                Featured Video &amp; Channel Updates
              </h2>
            </div>
            {ytUrl ? (
              <a
                href={ytUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-center inline-flex items-center gap-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <YouTubeIcon className="w-4 h-4" />
                Subscribe
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-ink-muted placeholder-mark self-start sm:self-center">
                [YouTube Channel URL Placeholder]
              </span>
            )}
          </div>

          {ytId ? (
            <div className="aspect-[16/9] max-w-3xl rounded-lg overflow-hidden border border-line bg-navy-deep">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                title="Featured YouTube video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="space-y-3 max-w-4xl">
              <CampusVideoReel compact />
              <p className="text-xs text-ink-muted">
                Showing interactive campus virtual tour preview. Paste a YouTube video ID or link in Admin Settings to embed your official YouTube video here.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
