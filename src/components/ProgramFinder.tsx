import React, { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { useData } from '../lib/dataContext';
import { buildWhatsAppUrl } from '../lib/validation';
import type { PageRoute } from '../lib/types';
import { WhatsAppIcon } from './SocialIcons';

interface PathwayOption {
  id: string;
  label: string;
  recommended: string[];
  subjectsHighlight: string;
  nextStep: string;
}

const PATHWAYS: PathwayOption[] = [
  {
    id: 'grade8',
    label: 'Completed Grade 8',
    recommended: [
      'Matric — Science (Computer Science)',
      'Matric — Science (Biology)',
      'Matric — Arts / General Group',
    ],
    subjectsHighlight: 'Choose Computer Science for technology/engineering tracks, Biology for medical sciences, or Arts for humanities.',
    nextStep: 'Leads directly into FSc Pre-Medical, FSc Pre-Engineering, ICS, I.Com, or FA.',
  },
  {
    id: 'matric-bio',
    label: 'Matric (Biology)',
    recommended: ['FSc Pre-Medical', 'ICS (Computer Science)', 'FA (Humanities)'],
    subjectsHighlight: 'Core focus on Biology, Physics, and Chemistry alongside compulsory English, Urdu, and studies.',
    nextStep: 'Prepares students for medical, pharmacy, biotechnology, or general university degrees.',
  },
  {
    id: 'matric-cs',
    label: 'Matric (Computer / Math)',
    recommended: ['ICS (Computer Science)', 'FSc Pre-Engineering', 'I.Com (Commerce)'],
    subjectsHighlight: 'Strong alignment with Mathematics, Physics, Computer Science, and analytical problem solving.',
    nextStep: 'Opens direct pathways to BSCS, BSSE, BSIT, BS AI / Data Science, and Engineering.',
  },
  {
    id: 'matric-arts',
    label: 'Matric (Arts / General)',
    recommended: ['FA (Humanities)', 'I.Com (Commerce)'],
    subjectsHighlight: 'Focus on languages, social sciences, education, economics, or foundational commerce & accounting.',
    nextStep: 'Leads toward BBA, BS English, Law, Education, Media Studies, or Social Sciences.',
  },
  {
    id: 'inter-eng-ics',
    label: 'Intermediate (ICS / Pre-Eng)',
    recommended: [
      'BS Computer Science (BSCS)',
      'BS Software Engineering (BSSE)',
      'BS Information Technology (BSIT)',
      'BS Artificial Intelligence / Data Science',
      'BS Mathematics',
    ],
    subjectsHighlight: 'Programming, Data Structures, Databases, Networking, Machine Learning, Cloud Computing, and Final Year Projects.',
    nextStep: '4-year (8-semester) undergraduate degrees preparing graduates for software and tech careers.',
  },
  {
    id: 'inter-med-com-arts',
    label: 'Intermediate (Pre-Med / I.Com / FA)',
    recommended: [
      'BBA (Business Administration)',
      'BS English',
      'BS Information Technology (subject to prerequisites)',
    ],
    subjectsHighlight: 'Management, Accounting, Economics, Academic Writing, Linguistics, and applied IT fundamentals.',
    nextStep: 'Confirm specific subject eligibility and campus availability with our Admissions Office.',
  },
];

export function ProgramFinder({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const { settings } = useData();
  const [selectedId, setSelectedId] = useState<string>(PATHWAYS[0].id);
  const current = PATHWAYS.find((p) => p.id === selectedId) || PATHWAYS[0];

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Wholeworldtechnologies School and College, my current stage is "${current.label}". Please guide me about ${current.recommended.join(', ')} admissions.`
  );

  return (
    <section
      aria-labelledby="pathway-finder-heading"
      className="bg-white border border-line rounded-xl p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-gold-hover">
          <Compass className="w-4 h-4" aria-hidden="true" />
          Interactive Study Pathway Guide
        </p>
        <h2
          id="pathway-finder-heading"
          className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy"
        >
          Not sure which program fits best?
        </h2>
        <p className="text-sm text-ink-muted leading-relaxed">
          Select your current completed level below to view recommended Matric, Intermediate, or BS options offered at Wholeworldtechnologies School and College.
        </p>
      </div>

      {/* Stage Selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select your current qualification">
        {PATHWAYS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={selectedId === opt.id}
            onClick={() => setSelectedId(opt.id)}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              selectedId === opt.id
                ? 'bg-navy text-white border-navy'
                : 'bg-canvas text-ink-muted border-line hover:border-navy/40 hover:text-navy'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Recommendation Panel */}
      <div className="bg-canvas border border-line rounded-lg p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div>
            <p className="text-xs font-semibold text-ink-muted mb-2">
              Recommended Programs for &ldquo;{current.label}&rdquo;
            </p>
            <ul className="space-y-1.5">
              {current.recommended.map((prog) => (
                <li
                  key={prog}
                  className="font-serif-display text-lg font-semibold text-navy"
                >
                  {prog}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-ink-muted leading-relaxed">
            {current.subjectsHighlight}{' '}
            <span className="text-ink font-medium">{current.nextStep}</span>
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('admissions')}
            className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer"
          >
            Apply for this Track
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#168C46] hover:bg-[#12753A] text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Ask Counsellor on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
