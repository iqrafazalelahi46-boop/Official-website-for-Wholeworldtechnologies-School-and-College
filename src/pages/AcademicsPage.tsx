import React, { useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Monitor } from 'lucide-react';
import {
  BS_PROGRAMS,
  CAMPUS_IMAGES,
  INTERMEDIATE_PROGRAMS,
  MATRIC_PROGRAMS,
  type CourseProgram,
} from '../lib/defaults';
import type { PageRoute } from '../lib/types';
import { CampusImage } from '../components/CampusImage';
import { ProgramFinder } from '../components/ProgramFinder';

type AcademicsTab = 'all' | 'matric' | 'intermediate' | 'bs';

function ProgramCard({
  program,
  index,
  badgeLabel,
  onApply,
}: {
  program: CourseProgram;
  index: number;
  badgeLabel: string;
  onApply: () => void;
}) {
  return (
    <article className="bg-white border border-line rounded-xl p-6 flex flex-col">
      <p className="text-xs font-semibold text-gold-hover mb-1.5 tabular-nums">
        0{index + 1}. {badgeLabel}
      </p>
      <h3 className="font-serif-display text-xl font-semibold text-navy leading-snug mb-1">
        {program.level}
      </h3>
      <p className="text-xs text-ink-muted mb-4">{program.duration}</p>
      <p className="text-sm text-ink-muted leading-relaxed mb-5">
        {program.summary}
      </p>
      <div className="pt-4 border-t border-line mt-auto space-y-4">
        <div>
          <p className="text-xs font-semibold text-navy mb-2">
            Subjects &amp; Core Courses
          </p>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            {program.subjects.map((sub) => (
              <li key={sub} className="leading-snug">
                {sub}
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onApply}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold-hover transition-colors cursor-pointer pt-1"
        >
          Enquire for this program
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function AcademicsPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [tab, setTab] = useState<AcademicsTab>('all');

  const showMatric = tab === 'all' || tab === 'matric';
  const showInter = tab === 'all' || tab === 'intermediate';
  const showBs = tab === 'all' || tab === 'bs';

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Curriculum &amp; Programs
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            Matric, Intermediate &amp; BS Programs
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Explore complete subject outlines across SSC (Matric), HSSC (Intermediate), and 4-year BS degree pathways offered across Islamabad, Rawalpindi, and Lahore.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Academic program level filter"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-line rounded-lg"
        >
          {(
            [
              { id: 'all', label: 'All Programs' },
              { id: 'matric', label: 'Matric (SSC)' },
              { id: 'intermediate', label: 'Intermediate (HSSC)' },
              { id: 'bs', label: 'BS Programs (4-Year)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? 'bg-navy text-white'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Interactive Study Pathway Advisor */}
        <ProgramFinder onNavigate={onNavigate} />

        {/* MATRIC (SSC) SECTION */}
        {showMatric && (
          <section aria-labelledby="matric-heading" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-hover">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  School Section · Grades 9 &amp; 10
                </div>
                <h2
                  id="matric-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy"
                >
                  Matriculation (SSC)
                </h2>
                <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
                  Structured board preparation in Science (Computer Science &amp; Biology) and Arts / General groups with dedicated lab practicals and core compulsory subjects.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
                  <CampusImage
                    src={CAMPUS_IMAGES.scienceLab}
                    alt="Science laboratory supporting Matric practical classes"
                    className="w-full h-full object-cover"
                    fallbackLabel="Science Lab"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {MATRIC_PROGRAMS.map((prog, idx) => (
                <ProgramCard
                  key={prog.id}
                  program={prog}
                  index={idx}
                  badgeLabel="Matric Track"
                  onApply={() => onNavigate('admissions')}
                />
              ))}
            </div>
          </section>
        )}

        {/* INTERMEDIATE (HSSC) SECTION */}
        {showInter && (
          <section
            aria-labelledby="inter-heading"
            className={`space-y-8 ${showMatric ? 'pt-12 border-t border-line' : ''}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-hover">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  College Section · Grades 11 &amp; 12
                </div>
                <h2
                  id="inter-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy"
                >
                  Intermediate (HSSC)
                </h2>
                <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
                  Focused two-year college programs across Pre-Medical, Pre-Engineering, Computer Science (ICS), Commerce (I.Com), and Humanities (FA).
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
                  <CampusImage
                    src={CAMPUS_IMAGES.lectureStudio}
                    alt="Smart lecture classroom for Intermediate college students"
                    className="w-full h-full object-cover"
                    fallbackLabel="Lecture Studio"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {INTERMEDIATE_PROGRAMS.map((prog, idx) => (
                <ProgramCard
                  key={prog.id}
                  program={prog}
                  index={idx}
                  badgeLabel="Intermediate"
                  onApply={() => onNavigate('admissions')}
                />
              ))}
            </div>
          </section>
        )}

        {/* BS PROGRAMS SECTION */}
        {showBs && (
          <section
            aria-labelledby="bs-heading"
            className={`space-y-8 ${showMatric || showInter ? 'pt-12 border-t border-line' : ''}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-hover">
                  <Monitor className="w-4 h-4" aria-hidden="true" />
                  Undergraduate Section · 4 Years / 8 Semesters
                </div>
                <h2
                  id="bs-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy"
                >
                  BS Degree Programs
                </h2>
                <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
                  Undergraduate pathways centered on computing, software engineering, IT, artificial intelligence, business, English, and mathematics. Confirm specific campus intake and affiliation details with our admissions office.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
                  <CampusImage
                    src={CAMPUS_IMAGES.computerLab}
                    alt="BS Computer Science and Software Engineering laboratory"
                    className="w-full h-full object-cover"
                    fallbackLabel="Computer Science Lab"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {BS_PROGRAMS.map((prog, idx) => (
                <ProgramCard
                  key={prog.id}
                  program={prog}
                  index={idx}
                  badgeLabel="BS Degree"
                  onApply={() => onNavigate('admissions')}
                />
              ))}
            </div>
          </section>
        )}

        {/* Campus & Affiliation Note */}
        <p className="text-xs text-ink-muted leading-relaxed border-t border-line pt-6 max-w-3xl">
          Subject lists reflect standard Matric (SSC), Intermediate (HSSC), and 4-year BS curriculum outlines. Exact elective availability, exam board/university affiliation, and fee schedules for Islamabad, Rawalpindi, and Lahore campuses are provided upon admission enquiry.
        </p>

        {/* Admissions CTA */}
        <div className="bg-white border border-line rounded-xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-navy mb-1">
              Ready to apply for Matric, Intermediate, or BS?
            </h3>
            <p className="text-sm text-ink-muted">
              Submit your online admission enquiry or chat with us directly on WhatsApp (03459991790).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('admissions')}
            className="self-start sm:self-center inline-flex items-center gap-2 bg-navy text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-navy-soft transition-colors whitespace-nowrap cursor-pointer"
          >
            Apply Now
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
