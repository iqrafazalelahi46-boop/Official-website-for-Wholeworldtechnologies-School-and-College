import React, { useState } from 'react';
import { User, Users } from 'lucide-react';
import { useData } from '../lib/dataContext';
import type { PageRoute } from '../lib/types';
import { CampusImage } from '../components/CampusImage';

type DeptFilter = 'All' | 'School' | 'College' | 'Administration';

export function FacultyPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const { settings, faculty, loadingPublic } = useData();
  const [filter, setFilter] = useState<DeptFilter>('All');

  const visible =
    filter === 'All'
      ? faculty
      : faculty.filter((member) => member.department === filter);

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Educators &amp; Leadership
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Leadership &amp; Faculty
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Meet our institutional leadership and faculty profiles published by the administration across School, College, and BS wings.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Institutional Leadership */}
        <section aria-labelledby="leadership-heading" className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-hover mb-1">
              Executive Administration
            </p>
            <h2
              id="leadership-heading"
              className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy"
            >
              Principal &amp; Vice Principal
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white border border-line rounded-xl p-6 flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-navy text-gold-bright flex items-center justify-center shrink-0">
                <User className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-gold-hover font-semibold">Principal</p>
                <h3 className="font-serif-display text-2xl font-semibold text-navy">
                  {settings.principalName}
                </h3>
                <p className="text-sm text-ink-muted">{settings.principalTitle}</p>
              </div>
            </article>
            <article className="bg-white border border-line rounded-xl p-6 flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-navy-soft text-gold-bright flex items-center justify-center shrink-0">
                <User className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-gold-hover font-semibold">Vice Principal</p>
                <h3 className="font-serif-display text-2xl font-semibold text-navy">
                  {settings.vicePrincipalName}
                </h3>
                <p className="text-sm text-ink-muted">{settings.vicePrincipalTitle}</p>
              </div>
            </article>
          </div>
        </section>

        {/* Department Faculty Filter Bar */}
        <div className="space-y-8 pt-6 border-t border-line">
          <div
            role="tablist"
            aria-label="Filter faculty by department"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-line rounded-lg"
          >
            {(['All', 'School', 'College', 'Administration'] as const).map((dept) => (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={filter === dept}
                onClick={() => setFilter(dept)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === dept
                    ? 'bg-navy text-white'
                    : 'text-ink-muted hover:text-navy'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

        {loadingPublic ? (
          <p className="text-sm text-ink-muted">Loading faculty directory...</p>
        ) : visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-line rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-canvas border-b border-line flex items-center justify-center overflow-hidden">
                  {member.photoUrl ? (
                    <CampusImage
                      src={member.photoUrl}
                      alt={member.photoAlt || `${member.name}, ${member.role}`}
                      className="w-full h-full object-cover object-top"
                      fallbackLabel={member.name}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-ink-muted p-6">
                      <User className="w-10 h-10 text-navy/30 mb-2" aria-hidden="true" />
                      <span className="text-xs">Photo pending upload</span>
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col">
                  <p className="text-xs text-ink-muted">
                    {member.department}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {member.role}
                  </p>
                  <h2 className="font-serif-display text-xl font-semibold text-navy">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-ink">{member.subject}</p>
                  <p className="text-sm text-ink-muted pt-2 border-t border-line mt-auto">
                    {member.qualification}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-line rounded-xl p-10 text-center max-w-2xl mx-auto space-y-4">
            <Users className="w-10 h-10 text-navy/30 mx-auto" aria-hidden="true" />
            <h2 className="font-serif-display text-2xl font-semibold text-navy">
              {faculty.length === 0
                ? 'Faculty profiles will be published shortly'
                : `No profiles listed under ${filter}`}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              We do not populate placeholder staff names or fabricated qualifications. Authorized administrators can add official faculty members, photos, subjects, and credentials from the Admin Panel.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-md bg-navy text-white hover:bg-navy-soft transition-colors cursor-pointer"
            >
              Add Faculty in Admin Panel
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
