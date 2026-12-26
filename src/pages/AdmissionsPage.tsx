import React, { useMemo, useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, FileText, AlertCircle, Send, Check, Copy } from 'lucide-react';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { useData } from '../lib/dataContext';
import { ALL_ADMISSION_PROGRAM_OPTIONS, REQUIRED_DOCUMENTS } from '../lib/defaults';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  buildWhatsAppUrl,
  isPlaceholderValue,
} from '../lib/validation';
import { WhatsAppIcon } from '../components/SocialIcons';
import { AdmissionsFaq } from '../components/AdmissionsFaq';

const STEPS = [
  {
    num: '01',
    title: 'Submit Online Enquiry',
    detail: 'Share student details, preferred division (School or College), and parent contact information below.',
  },
  {
    num: '02',
    title: 'Counselling & Campus Visit',
    detail: 'Our admissions office reviews your enquiry and reaches out to schedule a consultation or campus tour.',
  },
  {
    num: '03',
    title: 'Documents & Assessment',
    detail: 'Submit required records and complete any applicable placement assessment or interview.',
  },
  {
    num: '04',
    title: 'Confirmation & Enrolment',
    detail: 'Receive official admission confirmation and complete fee submission as instructed by the office.',
  },
];

export function AdmissionsPage() {
  const { settings } = useData();
  const openedAtRef = useRef<number>(Date.now());
  const challenge = useMemo(() => {
    const a = 2 + Math.floor(Math.random() * 5);
    const b = 1 + Math.floor(Math.random() * 5);
    return { a, b, answer: a + b };
  }, []);

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [section, setSection] = useState<'school' | 'college'>('school');
  const [gradeOrProgram, setGradeOrProgram] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [humanCheck, setHumanCheck] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copiedChecklist, setCopiedChecklist] = useState(false);

  const readyDocsCount = REQUIRED_DOCUMENTS.filter((d) => checkedDocs[d]).length;

  const handleCopyChecklist = async () => {
    const lines = [
      'Wholeworldtechnologies School and College — Admission Document Checklist',
      ...REQUIRED_DOCUMENTS.map((d) => `${checkedDocs[d] ? '[x]' : '[ ]'} ${d}`),
      `Campuses: Islamabad / Rawalpindi / Lahore | Contact: ${settings.phone}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedChecklist(true);
      setTimeout(() => setCopiedChecklist(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Wholeworldtechnologies School and College, I just submitted an admission enquiry for ${studentName || 'a student'} (${section}).`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (website.trim() !== '') {
      setError('Submission blocked by spam protection.');
      return;
    }
    if (Date.now() - openedAtRef.current < 1500) {
      setError('Please take a moment to review your details before submitting.');
      return;
    }
    if (Number(humanCheck.trim()) !== challenge.answer) {
      setError(`Please solve the verification question: ${challenge.a} + ${challenge.b}.`);
      return;
    }

    const sName = studentName.trim();
    const pName = parentName.trim();
    const em = email.trim();
    const ph = phone.trim();
    const gp = gradeOrProgram.trim();
    const prev = previousSchool.trim();
    const msg = message.trim();

    if (sName.length < FIELD_LIMITS.studentName.min || sName.length > FIELD_LIMITS.studentName.max) {
      setError('Please enter the student name (2–120 characters).');
      return;
    }
    if (pName.length < FIELD_LIMITS.parentName.min || pName.length > FIELD_LIMITS.parentName.max) {
      setError('Please enter the parent or guardian name (2–120 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(em) || em.length > FIELD_LIMITS.email.max) {
      setError('Please enter a valid email address.');
      return;
    }
    if (ph.length < FIELD_LIMITS.phone.min || ph.length > FIELD_LIMITS.phone.max) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (gp.length < FIELD_LIMITS.gradeOrProgram.min || gp.length > FIELD_LIMITS.gradeOrProgram.max) {
      setError('Please specify the class, grade, or college program.');
      return;
    }

    setSubmitting(true);
    try {
      const docRef = await addDoc(collection(db, 'admissionEnquiries'), {
        studentName: sName,
        parentName: pName,
        email: em,
        phone: ph,
        section,
        gradeOrProgram: gp,
        previousSchool: prev.slice(0, FIELD_LIMITS.previousSchool.max),
        message: msg.slice(0, FIELD_LIMITS.enquiryMessage.max),
        website: '',
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedRef(docRef.id);
      setStudentName('');
      setParentName('');
      setEmail('');
      setPhone('');
      setGradeOrProgram('');
      setPreviousSchool('');
      setMessage('');
      setHumanCheck('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'admissionEnquiries');
      } catch {
        setError('Could not save your enquiry right now. Please check your details and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Join Our Community
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Admissions &amp; Enquiry
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Review the admission steps, interactive document checklist, and eligibility guidelines, then submit your online enquiry securely to our admissions office.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        {/* 4-Step Process */}
        <section>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy mb-8">
            Admission Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-line rounded-xl p-6"
              >
                <p className="text-xs font-semibold text-gold-hover mb-3 tabular-nums">
                  Step {step.num}
                </p>
                <h3 className="font-serif-display text-lg font-semibold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility, Documents, Fee Notice + Live Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-line rounded-xl p-6 space-y-4">
              <h2 className="font-serif-display text-2xl font-semibold text-navy">
                Eligibility Guidelines
              </h2>
              <div>
                <p className="text-xs font-semibold text-navy mb-1">School Section</p>
                <p className={`text-sm leading-relaxed ${isPlaceholderValue(settings.eligibilitySchool) ? 'placeholder-mark inline-block p-2.5' : 'text-ink-muted whitespace-pre-line'}`}>
                  {settings.eligibilitySchool}
                </p>
              </div>
              <div className="pt-3 border-t border-line">
                <p className="text-xs font-semibold text-navy mb-1">College Section</p>
                <p className={`text-sm leading-relaxed ${isPlaceholderValue(settings.eligibilityCollege) ? 'placeholder-mark inline-block p-2.5' : 'text-ink-muted whitespace-pre-line'}`}>
                  {settings.eligibilityCollege}
                </p>
              </div>
            </div>

            <div className="bg-white border border-line rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                  <h2 className="font-serif-display text-2xl font-semibold text-navy">
                    Required Documents
                  </h2>
                </div>
                <span className="text-xs font-semibold text-ink-muted tabular-nums whitespace-nowrap pt-1.5">
                  {readyDocsCount} of {REQUIRED_DOCUMENTS.length} ready
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                Check off items as you prepare your admission folder.
              </p>
              <ul className="space-y-1.5 text-sm">
                {REQUIRED_DOCUMENTS.map((docItem) => {
                  const checked = !!checkedDocs[docItem];
                  return (
                    <li key={docItem}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() =>
                          setCheckedDocs((prev) => ({
                            ...prev,
                            [docItem]: !prev[docItem],
                          }))
                        }
                        className={`w-full flex items-start gap-3 text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#ECFDF3] border-[#BBF7D0] text-[#14532D]'
                            : 'bg-canvas/50 border-line text-ink-muted hover:border-navy/30 hover:text-navy'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-[#15803D] border-[#15803D] text-white'
                              : 'bg-white border-line-strong'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={2.75} />}
                        </span>
                        <span className={checked ? 'line-through opacity-85' : ''}>
                          {docItem}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={handleCopyChecklist}
                className="w-full inline-flex items-center justify-center gap-2 border border-line-strong hover:border-navy text-navy text-xs font-semibold px-4 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                {copiedChecklist ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    Checklist copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Checklist
                  </>
                )}
              </button>
            </div>

            <div className="bg-white border border-line rounded-xl p-6 space-y-2">
              <h2 className="font-serif-display text-2xl font-semibold text-navy">
                Fee Information
              </h2>
              <p className={`text-sm leading-relaxed ${isPlaceholderValue(settings.feeNotice) ? 'placeholder-mark inline-block p-3' : 'text-ink-muted whitespace-pre-line'}`}>
                {settings.feeNotice}
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-line rounded-xl p-6 sm:p-10">
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy mb-2">
              Online Admission Enquiry
            </h2>
            <p className="text-sm text-ink-muted mb-8">
              Entries are stored securely in our database and visible exclusively to authorized school administrators.
            </p>

            {submittedRef ? (
              <div className="rounded-lg bg-[#ECFDF3] border border-[#BBF7D0] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#14532D] font-sans">
                      Admission enquiry received
                    </h3>
                    <p className="text-sm text-[#166534] mt-1 leading-relaxed">
                      Thank you for contacting Wholeworldtechnologies School and College. Your enquiry has been saved securely under reference ID{' '}
                      <span className="font-mono text-xs tabular-nums">{submittedRef.slice(0, 10)}</span>.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#168C46] hover:bg-[#12753A] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Follow up on WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      openedAtRef.current = Date.now();
                    }}
                    className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium border border-[#86EFAC] text-[#14532D] hover:bg-white transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="studentName" className="block text-sm font-medium text-navy mb-1.5">
                      Student Name *
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.studentName.max}
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                      placeholder="Full name of student"
                    />
                  </div>
                  <div>
                    <label htmlFor="parentName" className="block text-sm font-medium text-navy mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.parentName.max}
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                      placeholder="Full name of parent/guardian"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enqEmail" className="block text-sm font-medium text-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="enqEmail"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.email.max}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="enqPhone" className="block text-sm font-medium text-navy mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enqPhone"
                      type="tel"
                      required
                      maxLength={FIELD_LIMITS.phone.max}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none tabular-nums"
                      placeholder="Include country code if outside region"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enqSection" className="block text-sm font-medium text-navy mb-1.5">
                      Division *
                    </label>
                    <select
                      id="enqSection"
                      value={section}
                      onChange={(e) => setSection(e.target.value as 'school' | 'college')}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    >
                      <option value="school">School Section (Matric)</option>
                      <option value="college">College Section (Intermediate / BS)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="gradeOrProgram" className="block text-sm font-medium text-navy mb-1.5">
                      Program / Class Applying For *
                    </label>
                    <select
                      id="gradeOrProgram"
                      required
                      value={gradeOrProgram}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGradeOrProgram(val);
                        const match = ALL_ADMISSION_PROGRAM_OPTIONS.find(
                          (opt) => opt.label === val
                        );
                        if (match) setSection(match.section);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    >
                      <option value="">Select Matric, Intermediate, or BS</option>
                      <optgroup label="Matric (SSC — Grades 9 & 10)">
                        {ALL_ADMISSION_PROGRAM_OPTIONS.filter(
                          (o) => o.group === 'Matric (SSC)'
                        ).map((opt) => (
                          <option key={opt.label} value={opt.label}>
                            {opt.label}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Intermediate (HSSC — Grades 11 & 12)">
                        {ALL_ADMISSION_PROGRAM_OPTIONS.filter(
                          (o) => o.group === 'Intermediate (HSSC)'
                        ).map((opt) => (
                          <option key={opt.label} value={opt.label}>
                            {opt.label}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="BS Programs (4-Year Undergraduate)">
                        {ALL_ADMISSION_PROGRAM_OPTIONS.filter(
                          (o) => o.group === 'BS Programs (4-Year)'
                        ).map((opt) => (
                          <option key={opt.label} value={opt.label}>
                            {opt.label}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="previousSchool" className="block text-sm font-medium text-navy mb-1.5">
                    Previous School / Institution (optional)
                  </label>
                  <input
                    id="previousSchool"
                    type="text"
                    maxLength={FIELD_LIMITS.previousSchool.max}
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    placeholder="Current or previous school"
                  />
                </div>

                <div>
                  <label htmlFor="enqMessage" className="block text-sm font-medium text-navy mb-1.5">
                    Questions or Notes (optional)
                  </label>
                  <textarea
                    id="enqMessage"
                    rows={4}
                    maxLength={FIELD_LIMITS.enquiryMessage.max}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none resize-y"
                    placeholder="Ask about fees, schedules, campus visits, or transport..."
                  />
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="enqWebsite">Leave blank</label>
                  <input
                    id="enqWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {/* Arithmetic spam verification */}
                <div className="max-w-xs">
                  <label htmlFor="humanCheck" className="block text-sm font-medium text-navy mb-1.5">
                    Quick Verification: What is {challenge.a} + {challenge.b}? *
                  </label>
                  <input
                    id="humanCheck"
                    type="number"
                    required
                    value={humanCheck}
                    onChange={(e) => setHumanCheck(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none tabular-nums"
                    placeholder="Enter answer"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
                  </button>
                  <p className="text-xs text-ink-muted mt-3">
                    By submitting this form, you agree that our admissions office may contact you regarding your enquiry in line with our Privacy Policy.
                  </p>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <div className="max-w-4xl">
          <AdmissionsFaq />
        </div>
      </div>
    </div>
  );
}
