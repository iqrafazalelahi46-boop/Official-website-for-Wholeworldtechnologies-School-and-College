import React, { useCallback, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Globe,
  HardDriveDownload,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import { useData } from '../lib/dataContext';
import {
  FIELD_LIMITS,
  WHATSAPP_NUMBER_REGEX,
  buildMailtoUrl,
  buildWhatsAppUrl,
  extractYouTubeId,
  formatDisplayDate,
  formatTimestamp,
  isSafeHttpUrl,
  sanitizeCsvCell,
} from '../lib/validation';
import type {
  AdmissionEnquiry,
  ContactMessage,
  FacultyMember,
  GalleryCategory,
  GalleryItem,
  NewsEvent,
  PageRoute,
  SiteSettings,
} from '../lib/types';
import { WhatsAppIcon } from '../components/SocialIcons';
import { PWAInstallButton } from '../components/DesktopSaver';

type AdminTab =
  | 'enquiries'
  | 'messages'
  | 'news'
  | 'gallery'
  | 'faculty'
  | 'settings';

const FRONTEND_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'news', label: 'News & Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'social', label: 'Social Hub' },
  { id: 'contact', label: 'Contact' },
];

export function AdminPage({
  onNavigate,
}: {
  onNavigate?: (route: PageRoute) => void;
}) {
  const {
    settings,
    user,
    authReady,
    isAdmin,
    adminCheckDone,
    authError,
    signInAdmin,
    signOutAdmin,
    refreshPublicData,
  } = useData();

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [statusNote, setStatusNote] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [allNews, setAllNews] = useState<NewsEvent[]>([]);
  const [allGallery, setAllGallery] = useState<GalleryItem[]>([]);
  const [allFaculty, setAllFaculty] = useState<FacultyMember[]>([]);

  // News form
  const [newsType, setNewsType] = useState<'news' | 'event'>('news');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDate, setNewsDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [newsTime, setNewsTime] = useState('');
  const [newsLocation, setNewsLocation] = useState('');
  const [newsCategory, setNewsCategory] = useState('Announcement');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsBody, setNewsBody] = useState('');
  const [newsImageUrl, setNewsImageUrl] = useState('');
  const [newsImageAlt, setNewsImageAlt] = useState('');
  const [newsPublished, setNewsPublished] = useState(true);

  // Gallery form
  const [galMediaType, setGalMediaType] = useState<'photo' | 'video'>('photo');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('Campus');
  const [galTitle, setGalTitle] = useState('');
  const [galCaption, setGalCaption] = useState('');
  const [galAlt, setGalAlt] = useState('');
  const [galUrl, setGalUrl] = useState('');
  const [galIncludesStudents, setGalIncludesStudents] = useState(false);
  const [galConsentConfirmed, setGalConsentConfirmed] = useState(false);

  // Faculty form
  const [facName, setFacName] = useState('');
  const [facRole, setFacRole] = useState('');
  const [facDept, setFacDept] = useState<'School' | 'College' | 'Administration'>('School');
  const [facSubject, setFacSubject] = useState('');
  const [facQual, setFacQual] = useState('');
  const [facPhotoUrl, setFacPhotoUrl] = useState('');
  const [facPhotoAlt, setFacPhotoAlt] = useState('');
  const [facOrder, setFacOrder] = useState('10');

  // Settings form
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);
  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  const showToast = (kind: 'ok' | 'err', text: string) => {
    setStatusNote({ kind, text });
    window.setTimeout(() => {
      setStatusNote((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [enqSnap, msgSnap, newsSnap, galSnap, facSnap] = await Promise.all([
        getDocs(querySafe('admissionEnquiries')),
        getDocs(querySafe('contactMessages')),
        getDocs(querySafe('newsEvents')),
        getDocs(querySafe('galleryItems')),
        getDocs(querySafe('faculty')),
      ]);

      const enqList: AdmissionEnquiry[] = enqSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<AdmissionEnquiry, 'id'>) }))
        .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
      setEnquiries(enqList);

      const msgList: ContactMessage[] = msgSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessage, 'id'>) }))
        .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
      setMessages(msgList);

      const newsList: NewsEvent[] = newsSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<NewsEvent, 'id'>) }))
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      setAllNews(newsList);

      const galList: GalleryItem[] = galSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) }))
        .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
      setAllGallery(galList);

      const facList: FacultyMember[] = facSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<FacultyMember, 'id'>) }))
        .sort((a, b) => (a.displayOrder ?? 100) - (b.displayOrder ?? 100));
      setAllFaculty(facList);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'admin-dashboard');
      } catch {
        showToast('err', 'Unable to load admin records. Confirm your account has admin access.');
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && adminCheckDone) {
      loadAdminData();
    }
  }, [isAdmin, adminCheckDone, loadAdminData]);

  // Enquiry actions
  const updateEnquiryStatus = async (
    id: string,
    status: AdmissionEnquiry['status']
  ) => {
    try {
      await updateDoc(doc(db, 'admissionEnquiries', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      showToast('ok', `Enquiry marked as ${status}.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `admissionEnquiries/${id}`);
      } catch {
        showToast('err', 'Could not update enquiry status.');
      }
    }
  };

  const deleteEnquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'admissionEnquiries', id));
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      showToast('ok', 'Enquiry deleted.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `admissionEnquiries/${id}`);
      } catch {
        showToast('err', 'Could not delete enquiry.');
      }
    }
  };

  const exportEnquiriesCsv = () => {
    const header = [
      'Date',
      'Status',
      'Student Name',
      'Parent Name',
      'Email',
      'Phone',
      'Section',
      'Grade or Program',
      'Previous School',
      'Message',
    ];
    const rows = enquiries.map((e) => [
      formatTimestamp(e.createdAt),
      e.status,
      e.studentName,
      e.parentName,
      e.email,
      e.phone,
      e.section,
      e.gradeOrProgram,
      e.previousSchool || '',
      e.message || '',
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map(sanitizeCsvCell).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admission-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportMessagesCsv = () => {
    const header = ['Date', 'Status', 'Name', 'Email', 'Phone', 'Subject', 'Message'];
    const rows = messages.map((m) => [
      formatTimestamp(m.createdAt),
      m.status,
      m.name,
      m.email,
      m.phone || '',
      m.subject,
      m.message,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map(sanitizeCsvCell).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contact-messages-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportFullBackupJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      institution: settings.institutionName,
      settings: settingsDraft,
      enquiries,
      messages,
      newsEvents: allNews,
      gallery: allGallery,
      faculty: allFaculty,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wwt-school-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ok', 'Full backup file saved to your device.');
  };

  // Contact message actions
  const updateMessageStatus = async (
    id: string,
    status: ContactMessage['status']
  ) => {
    try {
      await updateDoc(doc(db, 'contactMessages', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
      showToast('ok', `Message marked as ${status}.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `contactMessages/${id}`);
      } catch {
        showToast('err', 'Could not update message status.');
      }
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contactMessages', id));
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showToast('ok', 'Message deleted.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `contactMessages/${id}`);
      } catch {
        showToast('err', 'Could not delete message.');
      }
    }
  };

  // Add News/Event
  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (newsTitle.trim().length < FIELD_LIMITS.newsTitle.min) {
      showToast('err', 'Please enter a title (at least 3 characters).');
      return;
    }
    if (newsSummary.trim().length < FIELD_LIMITS.newsSummary.min) {
      showToast('err', 'Please enter a short summary.');
      return;
    }
    if (newsBody.trim().length < FIELD_LIMITS.newsBody.min) {
      showToast('err', 'Please enter full details.');
      return;
    }
    const cleanImg = newsImageUrl.trim();
    if (cleanImg && !isSafeHttpUrl(cleanImg)) {
      showToast('err', 'Image URL must start with https:// or http://');
      return;
    }

    try {
      await addDoc(collection(db, 'newsEvents'), {
        type: newsType,
        title: newsTitle.trim().slice(0, FIELD_LIMITS.newsTitle.max),
        date: newsDate.trim(),
        eventTime: newsTime.trim().slice(0, 60),
        location: newsLocation.trim().slice(0, 140),
        category: (newsCategory.trim() || 'Announcement').slice(0, FIELD_LIMITS.newsCategory.max),
        summary: newsSummary.trim().slice(0, FIELD_LIMITS.newsSummary.max),
        body: newsBody.trim().slice(0, FIELD_LIMITS.newsBody.max),
        imageUrl: cleanImg.slice(0, FIELD_LIMITS.url.max),
        imageAlt: newsImageAlt.trim().slice(0, 200),
        published: newsPublished,
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewsTitle('');
      setNewsTime('');
      setNewsLocation('');
      setNewsSummary('');
      setNewsBody('');
      setNewsImageUrl('');
      setNewsImageAlt('');
      showToast('ok', 'Announcement saved.');
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'newsEvents');
      } catch {
        showToast('err', 'Could not save announcement.');
      }
    }
  };

  const toggleNewsPublished = async (item: NewsEvent) => {
    try {
      await updateDoc(doc(db, 'newsEvents', item.id), {
        published: !item.published,
        updatedAt: serverTimestamp(),
      });
      setAllNews((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, published: !n.published } : n))
      );
      await refreshPublicData();
      showToast('ok', !item.published ? 'Published to website.' : 'Moved to draft.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `newsEvents/${item.id}`);
      } catch {
        showToast('err', 'Could not update publish status.');
      }
    }
  };

  const deleteNews = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'newsEvents', id));
      setAllNews((prev) => prev.filter((n) => n.id !== id));
      await refreshPublicData();
      showToast('ok', 'Announcement deleted.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `newsEvents/${id}`);
      } catch {
        showToast('err', 'Could not delete announcement.');
      }
    }
  };

  // Add Gallery Item
  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const cleanUrl = galUrl.trim();
    if (!isSafeHttpUrl(cleanUrl)) {
      showToast('err', 'Please provide a valid https:// photo or YouTube video URL.');
      return;
    }
    if (galAlt.trim().length < FIELD_LIMITS.altText.min) {
      showToast('err', 'Please add descriptive alt text for accessibility.');
      return;
    }
    if (galIncludesStudents && !galConsentConfirmed) {
      showToast(
        'err',
        'Please confirm documented parent/guardian consent before publishing student media.'
      );
      return;
    }
    try {
      await addDoc(collection(db, 'galleryItems'), {
        mediaType: galMediaType,
        category: galMediaType === 'video' ? 'Videos' : galCategory,
        title: galTitle.trim().slice(0, FIELD_LIMITS.galleryTitle.max),
        caption: galCaption.trim().slice(0, FIELD_LIMITS.galleryCaption.max),
        altText: galAlt.trim().slice(0, FIELD_LIMITS.altText.max),
        url: cleanUrl.slice(0, FIELD_LIMITS.url.max),
        includesStudents: galIncludesStudents,
        consentConfirmed: galIncludesStudents ? galConsentConfirmed : true,
        authorUid: user.uid,
        createdAt: serverTimestamp(),
      });
      setGalTitle('');
      setGalCaption('');
      setGalAlt('');
      setGalUrl('');
      setGalIncludesStudents(false);
      setGalConsentConfirmed(false);
      showToast('ok', 'Gallery item added.');
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'galleryItems');
      } catch {
        showToast('err', 'Could not add gallery item.');
      }
    }
  };

  const deleteGallery = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'galleryItems', id));
      setAllGallery((prev) => prev.filter((g) => g.id !== id));
      await refreshPublicData();
      showToast('ok', 'Gallery item removed.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `galleryItems/${id}`);
      } catch {
        showToast('err', 'Could not remove gallery item.');
      }
    }
  };

  // Add Faculty Member
  const handleAddFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhoto = facPhotoUrl.trim();
    if (cleanPhoto && !isSafeHttpUrl(cleanPhoto)) {
      showToast('err', 'Photo URL must start with https:// or http://');
      return;
    }
    const orderNum = Math.max(0, Math.min(10000, Number(facOrder) || 10));
    try {
      await addDoc(collection(db, 'faculty'), {
        name: facName.trim().slice(0, FIELD_LIMITS.facultyName.max),
        role: facRole.trim().slice(0, FIELD_LIMITS.facultyRole.max),
        department: facDept,
        subject: facSubject.trim().slice(0, FIELD_LIMITS.facultySubject.max),
        qualification: facQual.trim().slice(0, FIELD_LIMITS.facultyQualification.max),
        photoUrl: cleanPhoto.slice(0, FIELD_LIMITS.url.max),
        photoAlt: facPhotoAlt.trim().slice(0, 200),
        displayOrder: orderNum,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setFacName('');
      setFacRole('');
      setFacSubject('');
      setFacQual('');
      setFacPhotoUrl('');
      setFacPhotoAlt('');
      showToast('ok', 'Faculty profile added.');
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'faculty');
      } catch {
        showToast('err', 'Could not add faculty profile.');
      }
    }
  };

  const deleteFaculty = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'faculty', id));
      setAllFaculty((prev) => prev.filter((f) => f.id !== id));
      await refreshPublicData();
      showToast('ok', 'Faculty profile removed.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `faculty/${id}`);
      } catch {
        showToast('err', 'Could not remove faculty profile.');
      }
    }
  };

  // Save Site Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = settingsDraft.whatsappNumber.replace(/\D/g, '');
    if (!WHATSAPP_NUMBER_REGEX.test(digitsOnly)) {
      showToast('err', 'WhatsApp number must contain digits only.');
      return;
    }
    const urlFields = [
      settingsDraft.whatsappChannelUrl,
      settingsDraft.instagramUrl,
      settingsDraft.youtubeUrl,
      settingsDraft.facebookUrl,
    ];
    for (const u of urlFields) {
      if (u.trim() && !isSafeHttpUrl(u.trim())) {
        showToast('err', 'All social URLs must start with https:// or http://');
        return;
      }
    }
    const parsedYtId = extractYouTubeId(settingsDraft.youtubeVideoId) || '';

    try {
      await setDoc(doc(db, 'siteSettings', 'public'), {
        institutionName: settingsDraft.institutionName.trim().slice(0, 140) || 'Wholeworldtechnologies School and College',
        tagline: settingsDraft.tagline.trim().slice(0, 220),
        admissionStatusText: settingsDraft.admissionStatusText.trim().slice(0, 160),
        phone: settingsDraft.phone.trim().slice(0, 40),
        email: settingsDraft.email.trim().slice(0, 160),
        address: settingsDraft.address.trim().slice(0, 300),
        officeHours: settingsDraft.officeHours.trim().slice(0, 180),
        mapQuery: settingsDraft.mapQuery.trim().slice(0, 240),
        whatsappNumber: digitsOnly.slice(0, 20),
        whatsappMessage: settingsDraft.whatsappMessage.trim().slice(0, 300),
        whatsappChannelUrl: settingsDraft.whatsappChannelUrl.trim().slice(0, 300),
        instagramUrl: settingsDraft.instagramUrl.trim().slice(0, 300),
        instagramHandle: settingsDraft.instagramHandle.trim().slice(0, 80),
        youtubeUrl: settingsDraft.youtubeUrl.trim().slice(0, 300),
        youtubeVideoId: parsedYtId.slice(0, 20),
        facebookUrl: settingsDraft.facebookUrl.trim().slice(0, 300),
        principalName: settingsDraft.principalName.trim().slice(0, 120),
        principalTitle: settingsDraft.principalTitle.trim().slice(0, 120),
        principalMessage: settingsDraft.principalMessage.trim().slice(0, 2400),
        vicePrincipalName: settingsDraft.vicePrincipalName.trim().slice(0, 120),
        vicePrincipalTitle: settingsDraft.vicePrincipalTitle.trim().slice(0, 120),
        vicePrincipalMessage: settingsDraft.vicePrincipalMessage.trim().slice(0, 2400),
        historyText: settingsDraft.historyText.trim().slice(0, 2400),
        missionText: settingsDraft.missionText.trim().slice(0, 1200),
        visionText: settingsDraft.visionText.trim().slice(0, 1200),
        feeNotice: settingsDraft.feeNotice.trim().slice(0, 1000),
        eligibilitySchool: settingsDraft.eligibilitySchool.trim().slice(0, 1000),
        eligibilityCollege: settingsDraft.eligibilityCollege.trim().slice(0, 1000),
        updatedAt: serverTimestamp(),
      });
      await refreshPublicData();
      showToast('ok', 'Institution settings saved and published live.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, 'siteSettings/public');
      } catch {
        showToast('err', 'Could not save institution settings.');
      }
    }
  };

  // Sign-In Gate
  if (!authReady || (user && !adminCheckDone)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-canvas px-4">
        <p className="text-sm text-ink-muted">Checking administrator access...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-canvas py-16 sm:py-24 px-4">
        <div className="max-w-md mx-auto bg-white border border-line rounded-xl p-8 sm:p-10 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-navy text-gold-bright flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy">
              Admin Panel Sign-In
            </h1>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
              Sign in with the verified administrator Google account ({BOOTSTRAPPED_ADMIN_EMAIL}) to manage enquiries, news, events, gallery items, faculty, and campus settings.
            </p>
          </div>
          {authError && (
            <p role="alert" className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-md p-3">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={signInAdmin}
            className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft text-white font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted hover:text-navy transition-colors pt-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Public Website
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-canvas py-16 sm:py-24 px-4">
        <div className="max-w-md mx-auto bg-white border border-line rounded-xl p-8 text-center space-y-4">
          <AlertCircle className="w-9 h-9 text-[#991B1B] mx-auto" aria-hidden="true" />
          <h1 className="font-serif-display text-2xl font-semibold text-navy">
            Access Restricted
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            Signed in as <strong className="text-ink">{user.email}</strong>. Only verified administrators can access this panel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={signOutAdmin}
              className="inline-flex items-center gap-2 border border-line-strong text-navy px-4 py-2 rounded-md text-sm font-medium hover:border-navy cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium text-ink-muted hover:text-navy cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Public Website
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
    { id: 'messages', label: `Messages (${messages.length})` },
    { id: 'news', label: `News & Events (${allNews.length})` },
    { id: 'gallery', label: `Gallery (${allGallery.length})` },
    { id: 'faculty', label: `Faculty (${allFaculty.length})` },
    { id: 'settings', label: 'Site Settings' },
  ];

  return (
    <div className="bg-canvas min-h-[70vh]">
      <section className="bg-navy text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-bright mb-1">
              Administrator Workspace
            </p>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white">
              Wholeworldtechnologies Admin Panel
            </h1>
            <p className="text-xs text-white/70 mt-1">Signed in as {user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <PWAInstallButton variant="admin" />
            <button
              type="button"
              onClick={exportFullBackupJson}
              className="inline-flex items-center gap-1.5 border border-white/30 hover:border-white px-3.5 py-2 rounded-md text-xs font-medium text-white whitespace-nowrap cursor-pointer"
            >
              <HardDriveDownload className="w-3.5 h-3.5" aria-hidden="true" />
              Backup JSON
            </button>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 border border-white/30 hover:border-white px-3.5 py-2 rounded-md text-xs font-medium text-white whitespace-nowrap cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                View Site
              </button>
            )}
            <button
              type="button"
              onClick={loadAdminData}
              className="inline-flex items-center gap-1.5 border border-white/30 hover:border-white px-3.5 py-2 rounded-md text-xs font-medium text-white whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={signOutAdmin}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-md text-xs font-medium text-white whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {onNavigate && (
        <div className="bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-4 overflow-x-auto">
            <span className="text-xs font-semibold text-ink-muted whitespace-nowrap shrink-0">
              Jump to Frontend:
            </span>
            <div className="flex items-center gap-1.5">
              {FRONTEND_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="px-2.5 py-1 text-xs font-medium text-navy hover:bg-canvas rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {statusNote && (
          <div
            role="status"
            className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm ${
              statusNote.kind === 'ok'
                ? 'bg-[#ECFDF3] border-[#BBF7D0] text-[#14532D]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
            }`}
          >
            {statusNote.kind === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{statusNote.text}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap gap-1 p-1 bg-white border border-line rounded-lg"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                tab === t.id
                  ? 'bg-navy text-white'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ENQUIRIES TAB */}
        {tab === 'enquiries' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ink-muted">
                Note: Automated email alerts require connecting an email delivery service (such as Resend or Firebase Trigger Email). Use the reply buttons below to respond immediately.
              </p>
              {enquiries.length > 0 && (
                <button
                  type="button"
                  onClick={exportEnquiriesCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy bg-white border border-line-strong rounded-md hover:border-navy cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Export CSV
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white border border-line rounded-xl p-10 text-center text-sm text-ink-muted">
                No admission enquiries have been submitted yet.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((item) => {
                  const waReply = buildWhatsAppUrl(
                    item.phone,
                    `Hello ${item.parentName}, thank you for your admission enquiry for ${item.studentName} at Wholeworldtechnologies School and College.`
                  );
                  const mailReply = buildMailtoUrl(
                    item.email,
                    `Admission Enquiry — ${item.studentName}`,
                    `Dear ${item.parentName},\n\nThank you for your enquiry regarding ${item.gradeOrProgram} (${item.section}).\n\nRegards,\nWholeworldtechnologies School and College`
                  );
                  return (
                    <article key={item.id} className="bg-white border border-line rounded-xl p-6 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs text-ink-muted tabular-nums mb-1">
                            {item.section === 'college' ? 'College' : 'School'}
                            <span className="mx-2">·</span>
                            {item.gradeOrProgram}
                            <span className="mx-2">·</span>
                            {formatTimestamp(item.createdAt)}
                          </p>
                          <h2 className="font-serif-display text-xl font-semibold text-navy">
                            {item.studentName}
                          </h2>
                          <p className="text-sm text-ink-muted">
                            Parent/Guardian: {item.parentName}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${item.studentName}`}
                            value={item.status}
                            onChange={(e) =>
                              updateEnquiryStatus(
                                item.id,
                                e.target.value as AdmissionEnquiry['status']
                              )
                            }
                            className="px-2.5 py-1.5 rounded-md border border-line-strong text-xs font-medium bg-white"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(item.id)}
                            aria-label={`Delete enquiry from ${item.studentName}`}
                            className="p-2 text-ink-muted hover:text-[#991B1B] rounded-md hover:bg-[#FEF2F2] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-3 border-t border-line">
                        <div>
                          <span className="text-xs text-ink-muted block">Email</span>
                          <span className="break-all">{item.email}</span>
                        </div>
                        <div>
                          <span className="text-xs text-ink-muted block">Phone / WhatsApp</span>
                          <span className="tabular-nums">{item.phone}</span>
                        </div>
                        <div>
                          <span className="text-xs text-ink-muted block">Previous School</span>
                          <span>{item.previousSchool || '—'}</span>
                        </div>
                      </div>

                      {item.message && (
                        <p className="text-sm text-ink-muted bg-canvas p-3 rounded-md border border-line">
                          {item.message}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {mailReply && (
                          <a
                            href={mailReply}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line-strong rounded-md hover:border-navy"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            Email Reply
                          </a>
                        )}
                        {waReply && (
                          <a
                            href={waReply}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#168C46] border border-[#BBF7D0] bg-[#ECFDF3] rounded-md hover:bg-[#DCFCE7]"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            WhatsApp Reply
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* CONTACT MESSAGES TAB */}
        {tab === 'messages' && (
          <div className="space-y-4">
            {messages.length > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={exportMessagesCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy bg-white border border-line-strong rounded-md hover:border-navy cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            )}
            {messages.length === 0 ? (
              <div className="bg-white border border-line rounded-xl p-10 text-center text-sm text-ink-muted">
                No contact messages received yet.
              </div>
            ) : (
              messages.map((msg) => {
                const mailReply = buildMailtoUrl(
                  msg.email,
                  `Re: ${msg.subject}`,
                  `Hello ${msg.name},\n\n`
                );
                return (
                  <article key={msg.id} className="bg-white border border-line rounded-xl p-6 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-ink-muted tabular-nums mb-1">
                          {formatTimestamp(msg.createdAt)} · {msg.email}
                          {msg.phone ? ` · ${msg.phone}` : ''}
                        </p>
                        <h2 className="font-serif-display text-xl font-semibold text-navy">
                          {msg.subject}
                        </h2>
                        <p className="text-sm text-ink-muted">From: {msg.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for message from ${msg.name}`}
                          value={msg.status}
                          onChange={(e) =>
                            updateMessageStatus(
                              msg.id,
                              e.target.value as ContactMessage['status']
                            )
                          }
                          className="px-2.5 py-1.5 rounded-md border border-line-strong text-xs font-medium bg-white"
                        >
                          <option value="new">New</option>
                          <option value="resolved">Resolved</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteMessage(msg.id)}
                          aria-label={`Delete message from ${msg.name}`}
                          className="p-2 text-ink-muted hover:text-[#991B1B] rounded-md hover:bg-[#FEF2F2] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-ink-muted whitespace-pre-line bg-canvas p-3.5 rounded-md border border-line">
                      {msg.message}
                    </p>
                    {mailReply && (
                      <a
                        href={mailReply}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line-strong rounded-md hover:border-navy"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        Reply by Email
                      </a>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* NEWS & EVENTS TAB */}
        {tab === 'news' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddNews}
              className="lg:col-span-5 bg-white border border-line rounded-xl p-6 space-y-4"
            >
              <h2 className="font-serif-display text-xl font-semibold text-navy">
                Post News or Event
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Type</label>
                  <select
                    value={newsType}
                    onChange={(e) => setNewsType(e.target.value as 'news' | 'event')}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  >
                    <option value="news">News</option>
                    <option value="event">Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={newsDate}
                    onChange={(e) => setNewsDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="Headline"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                    placeholder="e.g., Admissions"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Time (optional)</label>
                  <input
                    type="text"
                    value={newsTime}
                    onChange={(e) => setNewsTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                    placeholder="e.g., 10:00 AM"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Location (optional)</label>
                <input
                  type="text"
                  value={newsLocation}
                  onChange={(e) => setNewsLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="e.g., Campus Auditorium"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Short Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Full Details *</label>
                <textarea
                  rows={4}
                  required
                  value={newsBody}
                  onChange={(e) => setNewsBody(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Photo URL (optional)</label>
                <input
                  type="url"
                  value={newsImageUrl}
                  onChange={(e) => setNewsImageUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Photo Alt Text</label>
                <input
                  type="text"
                  value={newsImageAlt}
                  onChange={(e) => setNewsImageAlt(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="Describe the image"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-navy">
                <input
                  type="checkbox"
                  checked={newsPublished}
                  onChange={(e) => setNewsPublished(e.target.checked)}
                />
                Publish immediately on website
              </label>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-navy hover:bg-navy-soft text-white font-semibold py-2.5 rounded-md text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Save Announcement
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {allNews.length === 0 ? (
                <div className="bg-white border border-line rounded-xl p-10 text-center text-sm text-ink-muted">
                  No news articles or events posted yet.
                </div>
              ) : (
                allNews.map((item) => (
                  <article key={item.id} className="bg-white border border-line rounded-xl p-5 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-ink-muted tabular-nums">
                        {item.type === 'event' ? 'Event' : 'News'} · {formatDisplayDate(item.date)} ·{' '}
                        <span className={item.published ? 'text-[#166534] font-medium' : 'text-gold-hover font-medium'}>
                          {item.published ? 'Published' : 'Draft'}
                        </span>
                      </p>
                      <h3 className="font-serif-display text-lg font-semibold text-navy">{item.title}</h3>
                      <p className="text-sm text-ink-muted">{item.summary}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleNewsPublished(item)}
                        className="px-3 py-1.5 text-xs font-medium border border-line-strong rounded-md text-navy hover:border-navy cursor-pointer"
                      >
                        {item.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNews(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="p-2 text-ink-muted hover:text-[#991B1B] rounded-md hover:bg-[#FEF2F2] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {tab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-5 bg-white border border-line rounded-xl p-6 space-y-4"
            >
              <h2 className="font-serif-display text-xl font-semibold text-navy">
                Add Photo or Video
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Media Type</label>
                  <select
                    value={galMediaType}
                    onChange={(e) => setGalMediaType(e.target.value as 'photo' | 'video')}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  >
                    <option value="photo">Photo</option>
                    <option value="video">YouTube Video</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Category</label>
                  <select
                    value={galMediaType === 'video' ? 'Videos' : galCategory}
                    onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                    disabled={galMediaType === 'video'}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white disabled:opacity-60"
                  >
                    <option value="Campus">Campus</option>
                    <option value="Academics">Academics</option>
                    <option value="Labs & Library">Labs &amp; Library</option>
                    <option value="Events">Events</option>
                    <option value="Videos">Videos</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">
                  {galMediaType === 'video' ? 'YouTube Video URL *' : 'Photo HTTPS URL *'}
                </label>
                <input
                  type="url"
                  required
                  value={galUrl}
                  onChange={(e) => setGalUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Accessible Alt Text *</label>
                <input
                  type="text"
                  required
                  value={galAlt}
                  onChange={(e) => setGalAlt(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="Brief description of what is shown"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Caption (optional)</label>
                <input
                  type="text"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>

              <div className="p-3.5 rounded-md bg-gold-tint border border-[#D8BE82] space-y-2">
                <label className="flex items-start gap-2 text-xs text-[#6B4F14] font-medium">
                  <input
                    type="checkbox"
                    checked={galIncludesStudents}
                    onChange={(e) => setGalIncludesStudents(e.target.checked)}
                    className="mt-0.5"
                  />
                  This photo or video includes identifiable students
                </label>
                {galIncludesStudents && (
                  <label className="flex items-start gap-2 text-xs text-navy font-medium">
                    <input
                      type="checkbox"
                      checked={galConsentConfirmed}
                      onChange={(e) => setGalConsentConfirmed(e.target.checked)}
                      className="mt-0.5"
                    />
                    I confirm documented parent/guardian consent is on file to publish this media.
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-navy hover:bg-navy-soft text-white font-semibold py-2.5 rounded-md text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {allGallery.length === 0 ? (
                <div className="bg-white border border-line rounded-xl p-10 text-center text-sm text-ink-muted">
                  No custom gallery items added yet. Default campus architecture placeholders are currently shown.
                </div>
              ) : (
                allGallery.map((g) => (
                  <article key={g.id} className="bg-white border border-line rounded-xl p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-ink-muted">
                        {g.mediaType} · {g.category}
                        {g.includesStudents ? ' · Consent confirmed' : ''}
                      </p>
                      <h3 className="font-semibold text-sm text-navy truncate">{g.title}</h3>
                      <p className="text-xs text-ink-muted truncate">{g.url}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGallery(g.id)}
                      aria-label={`Remove ${g.title}`}
                      className="p-2 text-ink-muted hover:text-[#991B1B] rounded-md hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* FACULTY TAB */}
        {tab === 'faculty' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddFaculty}
              className="lg:col-span-5 bg-white border border-line rounded-xl p-6 space-y-4"
            >
              <h2 className="font-serif-display text-xl font-semibold text-navy">
                Add Faculty Member
              </h2>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={facName}
                  onChange={(e) => setFacName(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Role / Title *</label>
                  <input
                    type="text"
                    required
                    value={facRole}
                    onChange={(e) => setFacRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                    placeholder="e.g., Senior Lecturer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Department</label>
                  <select
                    value={facDept}
                    onChange={(e) =>
                      setFacDept(e.target.value as 'School' | 'College' | 'Administration')
                    }
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  >
                    <option value="School">School</option>
                    <option value="College">College</option>
                    <option value="Administration">Administration</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Subject / Area *</label>
                <input
                  type="text"
                  required
                  value={facSubject}
                  onChange={(e) => setFacSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Qualification *</label>
                <input
                  type="text"
                  required
                  value={facQual}
                  onChange={(e) => setFacQual(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="e.g., MSc Computer Science"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-navy mb-1">Photo URL (optional)</label>
                  <input
                    type="url"
                    value={facPhotoUrl}
                    onChange={(e) => setFacPhotoUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">Order</label>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={facOrder}
                    onChange={(e) => setFacOrder(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-navy hover:bg-navy-soft text-white font-semibold py-2.5 rounded-md text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Save Faculty Profile
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {allFaculty.length === 0 ? (
                <div className="bg-white border border-line rounded-xl p-10 text-center text-sm text-ink-muted">
                  No faculty members added yet.
                </div>
              ) : (
                allFaculty.map((member) => (
                  <article key={member.id} className="bg-white border border-line rounded-xl p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-ink-muted">
                        {member.department} · {member.role}
                      </p>
                      <h3 className="font-serif-display text-lg font-semibold text-navy">{member.name}</h3>
                      <p className="text-sm text-ink-muted">
                        {member.subject} · {member.qualification}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteFaculty(member.id)}
                      aria-label={`Delete ${member.name}`}
                      className="p-2 text-ink-muted hover:text-[#991B1B] rounded-md hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* SITE SETTINGS TAB */}
        {tab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-line rounded-xl p-6 sm:p-8 space-y-8"
          >
            <div>
              <h2 className="font-serif-display text-2xl font-semibold text-navy">
                Institution Contact, Social &amp; Content Settings
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Replace placeholders below with your real details. Saving updates the live website immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Phone</label>
                <input
                  type="text"
                  value={settingsDraft.phone}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Email</label>
                <input
                  type="text"
                  value={settingsDraft.email}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Address</label>
                <input
                  type="text"
                  value={settingsDraft.address}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Office Hours</label>
                <input
                  type="text"
                  value={settingsDraft.officeHours}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, officeHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Google Maps Search Query</label>
                <input
                  type="text"
                  value={settingsDraft.mapQuery}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, mapQuery: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="Street, city, country"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Hero Admission Notice</label>
                <input
                  type="text"
                  value={settingsDraft.admissionStatusText}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, admissionStatusText: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-navy mb-1">
                  WhatsApp Number (international, digits only e.g. 923001234567)
                </label>
                <input
                  type="text"
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">WhatsApp Channel URL</label>
                <input
                  type="url"
                  value={settingsDraft.whatsappChannelUrl}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappChannelUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                  placeholder="https://whatsapp.com/channel/..."
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Instagram Profile URL</label>
                <input
                  type="url"
                  value={settingsDraft.instagramUrl}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Instagram Handle</label>
                <input
                  type="text"
                  value={settingsDraft.instagramHandle}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, instagramHandle: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">YouTube Channel URL</label>
                <input
                  type="url"
                  value={settingsDraft.youtubeUrl}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, youtubeUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Featured YouTube Video ID or URL</label>
                <input
                  type="text"
                  value={settingsDraft.youtubeVideoId}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, youtubeVideoId: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-navy mb-1">Facebook Page URL</label>
                <input
                  type="url"
                  value={settingsDraft.facebookUrl}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, facebookUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Principal Name</label>
                <input
                  type="text"
                  value={settingsDraft.principalName}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, principalName: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Principal Title</label>
                <input
                  type="text"
                  value={settingsDraft.principalTitle}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, principalTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-navy mb-1">Principal Message</label>
                <textarea
                  rows={3}
                  value={settingsDraft.principalMessage}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, principalMessage: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Vice Principal Name</label>
                <input
                  type="text"
                  value={settingsDraft.vicePrincipalName}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, vicePrincipalName: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Vice Principal Title</label>
                <input
                  type="text"
                  value={settingsDraft.vicePrincipalTitle}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, vicePrincipalTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-navy mb-1">Vice Principal Message</label>
                <textarea
                  rows={3}
                  value={settingsDraft.vicePrincipalMessage}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, vicePrincipalMessage: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-navy mb-1">History</label>
                <textarea
                  rows={3}
                  value={settingsDraft.historyText}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, historyText: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Mission</label>
                <textarea
                  rows={3}
                  value={settingsDraft.missionText}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, missionText: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">Vision</label>
                <textarea
                  rows={3}
                  value={settingsDraft.visionText}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, visionText: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">School Eligibility</label>
                <textarea
                  rows={2}
                  value={settingsDraft.eligibilitySchool}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, eligibilitySchool: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1">College Eligibility</label>
                <textarea
                  rows={2}
                  value={settingsDraft.eligibilityCollege}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, eligibilityCollege: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-navy mb-1">Fee Information Notice</label>
                <textarea
                  rows={2}
                  value={settingsDraft.feeNotice}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, feeNotice: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-soft text-white font-semibold px-6 py-3 rounded-md text-sm transition-colors cursor-pointer"
            >
              Save &amp; Publish Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function querySafe(colName: string) {
  return query(collection(db, colName), limit(50));
}
