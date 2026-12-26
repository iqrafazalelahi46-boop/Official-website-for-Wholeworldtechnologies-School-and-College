import React from 'react';
import { useData } from '../lib/dataContext';

export function PrivacyPolicyPage() {
  const { settings } = useData();

  return (
    <div className="bg-canvas py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-line rounded-xl p-8 sm:p-12 space-y-8">
          <div className="border-b border-line pb-6">
            <p className="text-xs font-semibold tracking-wider text-gold-hover mb-2">
              Legal &amp; Safeguards
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-navy">
              Privacy Policy &amp; Media Consent
            </h1>
            <p className="text-sm text-ink-muted mt-2">
              {settings.institutionName}
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              1. Information We Collect
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              When parents, guardians, or prospective students submit our online Admission Enquiry Form or Contact Form, we collect the details provided—such as student and parent names, email address, phone or WhatsApp number, intended division/program, and message contents.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              2. How We Protect Form Entries
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              All enquiry and contact submissions are stored in a secured cloud database with strict access rules. Public visitors cannot view, list, or edit submitted records. Only verified institutional administrators signed into the Admin Panel can access or update enquiry records.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              3. Student Photo &amp; Video Consent Policy
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              We publish photographs or videos featuring identifiable students only after obtaining documented parent or guardian consent. Our Admin Panel requires administrators to confirm consent before any gallery media marked as including students can be saved. If you wish to withdraw consent or request removal of a photo, please contact the school office directly.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              4. External Social Platforms
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Links and optional embeds connecting to WhatsApp, Instagram, YouTube, and Facebook are governed by those platforms&apos; own privacy policies. Embedded YouTube videos use privacy-enhanced (`youtube-nocookie.com`) links where supported.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-navy">
              5. Contact &amp; Data Requests
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              To request correction or deletion of a submitted enquiry or contact record, reach our office using the contact details listed on the Contact page ({settings.email}).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
