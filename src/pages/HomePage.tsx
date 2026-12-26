import React from 'react';
import { ArrowRight, Calendar, BookOpen, GraduationCap, MessageCircle, Monitor, User } from 'lucide-react';
import { useData } from '../lib/dataContext';
import { CAMPUS_IMAGES } from '../lib/defaults';
import {
  buildWhatsAppUrl,
  formatDisplayDate,
  isPlaceholderValue,
  safeExternalUrl,
} from '../lib/validation';
import type { PageRoute } from '../lib/types';
import { CampusImage } from '../components/CampusImage';
import { CampusVideoReel } from '../components/CampusVideoReel';
import { AdmissionsFaq } from '../components/AdmissionsFaq';
import {
  CrestMark,
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/SocialIcons';

interface HomePageProps {
  onNavigate: (route: PageRoute, itemId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { settings, newsEvents } = useData();
  const latestUpdates = newsEvents.slice(0, 3);
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );
  const waChannelUrl = safeExternalUrl(settings.whatsappChannelUrl);
  const igUrl = safeExternalUrl(settings.instagramUrl);
  const ytUrl = safeExternalUrl(settings.youtubeUrl);
  const fbUrl = safeExternalUrl(settings.facebookUrl);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-navy-deep text-white overflow-hidden">
        <div className="absolute inset-0">
          <CampusImage
            src={CAMPUS_IMAGES.hero}
            alt="Wholeworldtechnologies School and College campus courtyard placeholder view"
            className="w-full h-full object-cover"
            loading="eager"
            fallbackLabel="Campus Courtyard"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09172E]/92 via-[#0F2342]/78 to-[#09172E]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold-bright mb-4">
              {settings.admissionStatusText}
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white mb-6">
              Wholeworldtechnologies School and College
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              A focused, supportive learning community preparing students across School and College levels with clear instruction, strong fundamentals, and open communication with parents.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white font-medium px-6 py-3 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              >
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Utility Strip */}
      <section className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Divisions</p>
              <p className="font-semibold text-navy">School &amp; College Sections</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Admissions</p>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="font-semibold text-navy hover:text-gold-hover transition-colors cursor-pointer"
              >
                Online Enquiry Open
              </button>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Admissions Phone</p>
              <p className={isPlaceholderValue(settings.phone) ? 'text-ink-muted italic' : 'font-semibold text-navy tabular-nums'}>
                {settings.phone}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Office Hours</p>
              <p className={isPlaceholderValue(settings.officeHours) ? 'text-ink-muted italic truncate' : 'font-semibold text-navy truncate'}>
                {settings.officeHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-gold-hover">
                Welcome to Our Campus
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                Clear guidance for every stage from classroom foundations to college readiness.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                This website keeps parents, students, and prospective families informed about academic programs, admission requirements, campus news, and upcoming events. Official institution details, contact numbers, and media can be updated directly through the protected Admin Panel.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-semibold text-navy">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 border-b border-gold pb-0.5 hover:text-gold-hover transition-colors cursor-pointer"
                >
                  Read About Us
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('faculty')}
                  className="inline-flex items-center gap-1.5 border-b border-line-strong pb-0.5 hover:border-navy transition-colors cursor-pointer"
                >
                  Faculty Directory
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="aspect-[4/3]">
                  <CampusImage
                    src={CAMPUS_IMAGES.facade}
                    alt="Modern limestone and glass academic pavilion placeholder photo"
                    className="w-full h-full object-cover"
                    fallbackLabel="Academic Entrance Pavilion"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-ink-muted border-t border-line">
                  Placeholder architectural photograph. Replace with your official campus photo via the Gallery or Admin Panel.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Key Programs: Matric, Intermediate & BS */}
      <section className="py-16 sm:py-24 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
                Academic Divisions
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
                Matric, Intermediate &amp; BS Programs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              View all subjects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {/* Matric */}
            <article className="flex flex-col bg-canvas border border-line rounded-xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <CampusImage
                  src={CAMPUS_IMAGES.scienceLab}
                  alt="Science laboratory for Matric students"
                  className="w-full h-full object-cover"
                  fallbackLabel="Science Lab"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted mb-2">
                  <BookOpen className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Matric (SSC) · Grades 9 &amp; 10</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-navy mb-2">
                  Science &amp; Arts Groups
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5 flex-1">
                  Computer Science, Biology, Physics, Chemistry, Mathematics, and Arts/General electives with core compulsory subjects.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors cursor-pointer"
                >
                  Explore Matric subjects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Intermediate */}
            <article className="flex flex-col bg-canvas border border-line rounded-xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <CampusImage
                  src={CAMPUS_IMAGES.lectureStudio}
                  alt="Smart lecture classroom for Intermediate college students"
                  className="w-full h-full object-cover"
                  fallbackLabel="Lecture Studio"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted mb-2">
                  <GraduationCap className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Intermediate (HSSC) · Grades 11 &amp; 12</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-navy mb-2">
                  FSc, ICS, I.Com &amp; FA
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5 flex-1">
                  Pre-Medical, Pre-Engineering, Computer Science (ICS), Commerce (I.Com), and Humanities pathways preparing students for university.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors cursor-pointer"
                >
                  Explore Intermediate
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* BS Programs */}
            <article className="flex flex-col bg-canvas border border-line rounded-xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <CampusImage
                  src={CAMPUS_IMAGES.computerLab}
                  alt="BS Computer Science and IT laboratory"
                  className="w-full h-full object-cover"
                  fallbackLabel="BS Computer Lab"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted mb-2">
                  <Monitor className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>BS Degrees · 4 Years / 8 Semesters</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-navy mb-2">
                  BS Computing, Business &amp; More
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5 flex-1">
                  BSCS, BSSE, BSIT, BS AI / Data Science, BBA, BS English, and BS Mathematics curriculum tracks across our campuses.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors cursor-pointer"
                >
                  Explore BS subjects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Virtual Campus Tour Video Section */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-start gap-4">
              <CrestMark className="w-12 h-12 shrink-0 hidden sm:block" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
                  Virtual Tour &amp; Campus Film
                </p>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
                  Step Inside Our Campus
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              Open full gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <CampusVideoReel compact />
        </div>
      </section>

      {/* Latest News & Events */}
      <section className="py-16 sm:py-24 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
                Announcements &amp; Calendar
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
                Latest News &amp; Events
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              View all news &amp; events
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {latestUpdates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestUpdates.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onNavigate('news', item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate('news', item.id);
                    }
                  }}
                  className="bg-white border border-line rounded-xl p-6 hover:border-navy/40 transition-colors flex flex-col cursor-pointer"
                >
                  <p className="text-xs text-ink-muted mb-3 tabular-nums">
                    {item.type === 'event' ? 'Event' : 'News'}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {formatDisplayDate(item.date)}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-navy mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-4 flex-1">
                    {item.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy">
                    Read details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-canvas border border-line rounded-xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <Calendar className="w-4 h-4 text-gold" aria-hidden="true" />
                  No announcements published yet
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  We do not display fabricated announcements or dates. Once administrators publish official school notices, exam schedules, or event dates in the Admin Panel, they will appear automatically here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy border border-line-strong rounded-md hover:border-navy transition-colors whitespace-nowrap cursor-pointer"
              >
                Open Admin Panel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Social Media Community Section */}
      <section className="py-16 sm:py-24 bg-canvas border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
                Stay Connected
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
                Follow Our Official Channels
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('social')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              Visit Social Hub
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* WhatsApp */}
            <div className="border border-line rounded-xl p-6 bg-canvas flex flex-col">
              <WhatsAppIcon className="w-6 h-6 text-[#168C46] mb-4" />
              <h3 className="text-base font-semibold text-navy mb-1 font-sans">
                WhatsApp
              </h3>
              <p className="text-sm text-ink-muted mb-5 flex-1">
                Direct admission queries and official announcement channel updates.
              </p>
              {waChannelUrl || waUrl ? (
                <a
                  href={waChannelUrl || waUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors"
                >
                  {waChannelUrl ? 'Join Channel' : 'Start Chat'}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('social')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-navy transition-colors cursor-pointer"
                >
                  Set up link
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Instagram */}
            <div className="border border-line rounded-xl p-6 bg-canvas flex flex-col">
              <InstagramIcon className="w-6 h-6 text-navy mb-4" />
              <h3 className="text-base font-semibold text-navy mb-1 font-sans">
                Instagram
              </h3>
              <p className="text-sm text-ink-muted mb-5 flex-1">
                Campus highlights, approved student achievements, and event moments.
              </p>
              {igUrl ? (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors"
                >
                  View Profile
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('social')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-navy transition-colors cursor-pointer"
                >
                  Set up link
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* YouTube */}
            <div className="border border-line rounded-xl p-6 bg-canvas flex flex-col">
              <YouTubeIcon className="w-6 h-6 text-[#B91C1C] mb-4" />
              <h3 className="text-base font-semibold text-navy mb-1 font-sans">
                YouTube
              </h3>
              <p className="text-sm text-ink-muted mb-5 flex-1">
                Academic seminars, campus walkthroughs, and educational videos.
              </p>
              {ytUrl ? (
                <a
                  href={ytUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors"
                >
                  Subscribe
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('social')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-navy transition-colors cursor-pointer"
                >
                  Set up link
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Facebook */}
            <div className="border border-line rounded-xl p-6 bg-canvas flex flex-col">
              <FacebookIcon className="w-6 h-6 text-[#1D4ED8] mb-4" />
              <h3 className="text-base font-semibold text-navy mb-1 font-sans">
                Facebook
              </h3>
              <p className="text-sm text-ink-muted mb-5 flex-1">
                Official notices, parent-community updates, and event albums.
              </p>
              {fbUrl ? (
                <a
                  href={fbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors"
                >
                  Follow Page
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('social')}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-navy transition-colors cursor-pointer"
                >
                  Set up link
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Leadership & Common Questions */}
      <section className="py-16 sm:py-24 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
                  Institutional Leadership
                </p>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
                  Guided by Dedicated Educators
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
              >
                Read Leadership Messages
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-canvas border border-line rounded-xl p-6 sm:p-7 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy text-gold-bright flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-semibold text-gold-hover">
                    {settings.principalTitle}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-navy">
                    {settings.principalName}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
                    {settings.principalMessage}
                  </p>
                </div>
              </div>

              <div className="bg-canvas border border-line rounded-xl p-6 sm:p-7 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy text-gold-bright flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-semibold text-gold-hover">
                    {settings.vicePrincipalTitle}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-navy">
                    {settings.vicePrincipalName}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
                    {settings.vicePrincipalMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl">
            <AdmissionsFaq />
          </div>
        </div>
      </section>

      {/* Admissions Call-to-Action */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-white mb-3">
              Ready to enquire about admissions?
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Submit an online admission enquiry to request fee schedules, eligibility guidance, and campus visit timings directly from our admissions office.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer"
            >
              Submit Enquiry
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-white/35 hover:border-white text-white font-medium px-6 py-3 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Contact Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
