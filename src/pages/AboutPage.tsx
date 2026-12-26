import React from 'react';
import { ArrowRight, User } from 'lucide-react';
import { useData } from '../lib/dataContext';
import { CAMPUS_IMAGES } from '../lib/defaults';
import { isPlaceholderValue } from '../lib/validation';
import type { PageRoute } from '../lib/types';
import { CampusImage } from '../components/CampusImage';

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const { settings } = useData();

  return (
    <div className="bg-canvas">
      {/* Page Header */}
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            About the Institution
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            {settings.institutionName}
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Serving students and families across Islamabad, Rawalpindi, and Lahore with clear instruction across Matric, Intermediate, and BS pathways.
          </p>
        </div>
      </section>

      {/* History & Campus View */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif-display text-3xl font-semibold text-navy">
              Our Overview &amp; Heritage
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-2xl whitespace-pre-line">
              {settings.historyText}
            </p>
          </div>
          <div className="lg:col-span-5">
            <figure className="bg-white border border-line rounded-xl overflow-hidden">
              <div className="aspect-[4/3]">
                <CampusImage
                  src={CAMPUS_IMAGES.auditorium}
                  alt="College auditorium and lecture hall"
                  className="w-full h-full object-cover"
                  fallbackLabel="Campus Auditorium"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-ink-muted border-t border-line">
                Main auditorium &amp; convocation hall preview.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider text-gold-hover">
              01. Purpose
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy">
              Our Mission
            </h2>
            <p className="text-base text-ink-muted leading-relaxed whitespace-pre-line">
              {settings.missionText}
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider text-gold-hover">
              02. Direction
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy">
              Our Vision
            </h2>
            <p className="text-base text-ink-muted leading-relaxed whitespace-pre-line">
              {settings.visionText}
            </p>
          </div>
        </div>
      </section>

      {/* Principal & Vice Principal Leadership */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold tracking-wider text-gold-hover">
              Academic Leadership
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
              Messages from Our Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Principal */}
            <article className="bg-white border border-line rounded-xl p-8 flex flex-col gap-6">
              <div className="flex items-center gap-4 pb-5 border-b border-line">
                <div className="w-16 h-16 rounded-full bg-navy text-gold-bright flex items-center justify-center shrink-0 font-serif-display font-semibold text-lg">
                  <User className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gold-hover">Principal</p>
                  <h3
                    className={`font-serif-display text-2xl font-semibold text-navy ${
                      isPlaceholderValue(settings.principalName) ? 'italic' : ''
                    }`}
                  >
                    {settings.principalName}
                  </h3>
                  <p className="text-xs text-ink-muted">{settings.principalTitle}</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed whitespace-pre-line flex-1">
                {settings.principalMessage}
              </p>
            </article>

            {/* Vice Principal */}
            <article className="bg-white border border-line rounded-xl p-8 flex flex-col gap-6">
              <div className="flex items-center gap-4 pb-5 border-b border-line">
                <div className="w-16 h-16 rounded-full bg-navy-soft text-gold-bright flex items-center justify-center shrink-0 font-serif-display font-semibold text-lg">
                  <User className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gold-hover">Vice Principal</p>
                  <h3
                    className={`font-serif-display text-2xl font-semibold text-navy ${
                      isPlaceholderValue(settings.vicePrincipalName) ? 'italic' : ''
                    }`}
                  >
                    {settings.vicePrincipalName}
                  </h3>
                  <p className="text-xs text-ink-muted">{settings.vicePrincipalTitle}</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed whitespace-pre-line flex-1">
                {settings.vicePrincipalMessage}
              </p>
            </article>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-navy-soft transition-colors cursor-pointer"
            >
              Apply for Admission
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-line-strong text-navy px-6 py-3 rounded-md text-sm font-semibold hover:border-navy transition-colors cursor-pointer"
            >
              Contact Campuses
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
