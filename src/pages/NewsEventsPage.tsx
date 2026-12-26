import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, Newspaper } from 'lucide-react';
import { useData } from '../lib/dataContext';
import { formatDisplayDate } from '../lib/validation';
import type { PageRoute } from '../lib/types';
import { CampusImage } from '../components/CampusImage';
import { ShareBar } from '../components/ShareBar';

type NewsFilter = 'all' | 'news' | 'event';

interface NewsEventsPageProps {
  selectedId?: string;
  onNavigate: (route: PageRoute, itemId?: string) => void;
}

export function NewsEventsPage({ selectedId, onNavigate }: NewsEventsPageProps) {
  const { newsEvents, loadingPublic } = useData();
  const [filter, setFilter] = useState<NewsFilter>('all');
  const [activeId, setActiveId] = useState<string | null>(selectedId || null);

  useEffect(() => {
    setActiveId(selectedId || null);
  }, [selectedId]);

  const activeItem = activeId
    ? newsEvents.find((item) => item.id === activeId) || null
    : null;

  const filtered =
    filter === 'all'
      ? newsEvents
      : newsEvents.filter((item) => item.type === filter);

  const upcomingEvents = newsEvents
    .filter((item) => item.type === 'event')
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  if (activeItem) {
    return (
      <div className="bg-canvas py-12 sm:py-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => {
              setActiveId(null);
              onNavigate('news');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-gold-hover mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to News &amp; Events
          </button>

          <div className="bg-white border border-line rounded-xl overflow-hidden">
            {activeItem.imageUrl && (
              <div className="aspect-[16/9] border-b border-line bg-canvas">
                <CampusImage
                  src={activeItem.imageUrl}
                  alt={activeItem.imageAlt || activeItem.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={activeItem.title}
                />
              </div>
            )}

            <div className="p-7 sm:p-10 space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-ink-muted tabular-nums">
                  {activeItem.type === 'event' ? 'Event' : 'Announcement'}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {activeItem.category}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {formatDisplayDate(activeItem.date)}
                </p>
                <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                  {activeItem.title}
                </h1>
              </div>

              {(activeItem.eventTime || activeItem.location) && (
                <div className="flex flex-wrap gap-6 py-4 border-y border-line text-sm text-ink-muted">
                  {activeItem.eventTime && (
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
                      {activeItem.eventTime}
                    </span>
                  )}
                  {activeItem.location && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                      {activeItem.location}
                    </span>
                  )}
                </div>
              )}

              <p className="text-base font-medium text-ink leading-relaxed">
                {activeItem.summary}
              </p>

              <div className="text-base text-ink-muted leading-relaxed whitespace-pre-line">
                {activeItem.body}
              </div>

              <ShareBar title={activeItem.title} />
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Campus Updates
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            News &amp; Events Calendar
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Official announcements, notices, and upcoming events. Open any update to read full details and share via WhatsApp, Facebook, or X.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-8">
          <div
            role="tablist"
            aria-label="Filter announcements"
            className="inline-flex items-center gap-1 p-1 bg-white border border-line rounded-lg"
          >
            {(
              [
                { id: 'all', label: 'All Updates' },
                { id: 'news', label: 'News' },
                { id: 'event', label: 'Events' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === item.id
                    ? 'bg-navy text-white'
                    : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {loadingPublic ? (
            <p className="text-sm text-ink-muted">Loading announcements...</p>
          ) : filtered.length > 0 ? (
            <div className="space-y-5">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  onClick={() => {
                    setActiveId(item.id);
                    onNavigate('news', item.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(item.id);
                      onNavigate('news', item.id);
                    }
                  }}
                  className="bg-white border border-line rounded-xl p-6 hover:border-navy/40 transition-colors cursor-pointer space-y-3"
                >
                  <p className="text-xs text-ink-muted tabular-nums">
                    {item.type === 'event' ? 'Event' : 'News'}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {item.category}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {formatDisplayDate(item.date)}
                  </p>
                  <h2 className="font-serif-display text-2xl font-semibold text-navy leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                  {(item.eventTime || item.location) && (
                    <div className="flex flex-wrap gap-5 pt-1 text-xs text-ink-muted">
                      {item.eventTime && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                          {item.eventTime}
                        </span>
                      )}
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-line rounded-xl p-10 text-center space-y-4">
              <Newspaper className="w-10 h-10 text-navy/30 mx-auto" aria-hidden="true" />
              <h2 className="font-serif-display text-2xl font-semibold text-navy">
                No {filter === 'event' ? 'events' : 'announcements'} published yet
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                Authorized administrators can post official announcements, notices, and event dates directly from the Admin Panel.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="inline-flex items-center px-4 py-2.5 text-sm font-semibold rounded-md bg-navy text-white hover:bg-navy-soft transition-colors cursor-pointer"
              >
                Post in Admin Panel
              </button>
            </div>
          )}
        </div>

        {/* Event Calendar Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-line rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-line pb-4">
            <Calendar className="w-5 h-5 text-gold" aria-hidden="true" />
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              Event Calendar
            </h2>
          </div>

          {upcomingEvents.length > 0 ? (
            <ul className="space-y-4">
              {upcomingEvents.map((ev) => (
                <li key={ev.id} className="pb-4 border-b border-line last:border-b-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(ev.id);
                      onNavigate('news', ev.id);
                    }}
                    className="text-left w-full group cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-gold-hover tabular-nums">
                      {formatDisplayDate(ev.date)}
                    </p>
                    <p className="text-sm font-semibold text-navy group-hover:underline mt-0.5">
                      {ev.title}
                    </p>
                    {ev.location && (
                      <p className="text-xs text-ink-muted mt-0.5">{ev.location}</p>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted leading-relaxed">
              No scheduled campus events have been published yet. Events added in the Admin Panel appear in this calendar automatically.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
