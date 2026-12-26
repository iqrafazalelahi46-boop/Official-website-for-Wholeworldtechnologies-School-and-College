import React, { useMemo, useState } from 'react';
import { ShieldCheck, PlayCircle, X } from 'lucide-react';
import { useData } from '../lib/dataContext';
import { DEFAULT_GALLERY_ITEMS } from '../lib/defaults';
import { extractYouTubeId, safeExternalUrl } from '../lib/validation';
import type { GalleryCategory, GalleryItem } from '../lib/types';
import { CampusImage } from '../components/CampusImage';
import { CampusVideoReel } from '../components/CampusVideoReel';

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Campus',
  'Academics',
  'Labs & Library',
  'Events',
  'Videos',
];

export function GalleryPage() {
  const { galleryItems } = useData();
  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const combined = useMemo<GalleryItem[]>(() => {
    return [...galleryItems, ...DEFAULT_GALLERY_ITEMS];
  }, [galleryItems]);

  const visible = useMemo(() => {
    if (category === 'All') return combined;
    if (category === 'Videos') {
      return combined.filter((item) => item.mediaType === 'video' || item.category === 'Videos');
    }
    return combined.filter((item) => item.category === category);
  }, [combined, category]);

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Campus Media
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Photo &amp; Video Gallery
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Architectural campus placeholders are displayed until official photos and videos are uploaded through the Admin Panel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Consent Notice */}
        <div className="bg-white border border-line rounded-xl p-5 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="font-semibold text-navy">Student Photo Consent Policy:</strong>{' '}
            Photographs or videos featuring students are published only with documented parent/guardian consent. All default placeholder images show campus architecture only.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-line rounded-lg"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'bg-navy text-white'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Campus Virtual Tour Video Reel */}
        {(category === 'All' || category === 'Videos') && (
          <section className="space-y-3">
            <h2 className="font-serif-display text-2xl font-semibold text-navy">
              Campus Virtual Tour Video
            </h2>
            <CampusVideoReel />
          </section>
        )}

        {/* Media Grid */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((item) => {
              const ytId = item.mediaType === 'video' ? extractYouTubeId(item.url) : '';
              return (
                <article
                  key={item.id}
                  className="bg-white border border-line rounded-xl overflow-hidden flex flex-col"
                >
                  {item.mediaType === 'video' && ytId ? (
                    <div className="aspect-[16/9] bg-navy-deep">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                        title={item.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                  ) : item.mediaType === 'video' ? (
                    <div className="aspect-[4/3] bg-navy text-white flex flex-col items-center justify-center p-6 text-center">
                      <PlayCircle className="w-10 h-10 text-gold-bright mb-2" aria-hidden="true" />
                      <p className="text-sm font-medium">{item.title}</p>
                      {safeExternalUrl(item.url) && (
                        <a
                          href={safeExternalUrl(item.url) || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 text-xs font-semibold text-gold-bright underline"
                        >
                          Open Video Link
                        </a>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="aspect-[4/3] overflow-hidden bg-canvas cursor-pointer group focus:outline-none"
                      aria-label={`View larger photo: ${item.title}`}
                    >
                      <CampusImage
                        src={item.url}
                        alt={item.altText}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        fallbackLabel={item.title}
                      />
                    </button>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-ink-muted mb-1">
                      {item.category}
                      {item.isDefaultAsset ? ' · Placeholder' : ''}
                    </p>
                    <h2 className="font-serif-display text-lg font-semibold text-navy mb-1">
                      {item.title}
                    </h2>
                    {item.caption && (
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : category === 'Videos' ? (
          <p className="text-sm text-ink-muted bg-white border border-line rounded-xl px-5 py-4">
            Additional YouTube videos added through the Admin Panel will appear directly beneath the Virtual Campus Tour above.
          </p>
        ) : (
          <div className="bg-white border border-line rounded-xl p-10 text-center space-y-2">
            <PlayCircle className="w-10 h-10 text-navy/30 mx-auto" aria-hidden="true" />
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              No items in {category} yet
            </h2>
            <p className="text-sm text-ink-muted">
              Administrators can add photos or YouTube video links for this category inside the Admin Panel.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#09172E]/88 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <div>
                <p className="text-xs text-ink-muted">{lightboxItem.category}</p>
                <h3 className="font-serif-display text-lg font-semibold text-navy">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-navy hover:bg-canvas cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-navy-deep max-h-[70vh] flex items-center justify-center overflow-hidden">
              <CampusImage
                src={lightboxItem.url}
                alt={lightboxItem.altText}
                className="max-h-[70vh] w-full object-contain"
                fallbackLabel={lightboxItem.title}
              />
            </div>
            {lightboxItem.caption && (
              <p className="px-5 py-3 text-sm text-ink-muted border-t border-line">
                {lightboxItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
