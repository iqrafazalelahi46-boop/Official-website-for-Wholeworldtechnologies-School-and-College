import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useData } from '../lib/dataContext';

export function AdmissionsFaq() {
  const { settings } = useData();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Which campuses are accepting enquiries?',
      a: `Wholeworldtechnologies School and College serves students across Islamabad, Rawalpindi, and Lahore. Mention your preferred city in the admission enquiry form or WhatsApp message (${settings.phone}).`,
    },
    {
      q: 'What programs and levels are offered?',
      a: 'We cover Matric (SSC: Science Computer Science, Science Biology, Arts/General), Intermediate (HSSC: FSc Pre-Medical, FSc Pre-Engineering, ICS, I.Com, FA), and 4-year BS degree pathways (BSCS, BSSE, BSIT, BS AI/Data Science, BBA, BS English, BS Mathematics). Exact intake availability per campus is confirmed by the Admissions Office.',
    },
    {
      q: 'How can I request the fee structure?',
      a: `Tuition, laboratory, and semester fee schedules depend on your campus and program. Submit the Online Admission Enquiry form or message us directly on WhatsApp (${settings.phone}) to receive the official fee breakdown for the current session.`,
    },
    {
      q: 'Who leads the academic institution?',
      a: `The institution is led by Principal ${settings.principalName} and Vice Principal ${settings.vicePrincipalName}.`,
    },
    {
      q: 'What are the office hours for campus visits?',
      a: `Admissions and administrative office hours are ${settings.officeHours}. Please call or message before visiting to schedule a guided meeting.`,
    },
    {
      q: 'How are submitted forms and student photos protected?',
      a: 'Admission enquiries and contact messages are stored privately in our secured database and accessible only to verified administrators. Student photographs or videos are published only with documented parent/guardian consent.',
    },
  ];

  return (
    <section aria-labelledby="faq-heading" className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold tracking-wider text-gold-hover">
          Common Questions
        </p>
        <h2
          id="faq-heading"
          className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="divide-y divide-line bg-white border border-line rounded-xl overflow-hidden">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-canvas/70 transition-colors cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold text-navy">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gold shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-ink-muted leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
