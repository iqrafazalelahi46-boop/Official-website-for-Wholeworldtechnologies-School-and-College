export type PageRoute =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'faculty'
  | 'news'
  | 'gallery'
  | 'social'
  | 'contact'
  | 'privacy'
  | 'admin';

export interface SiteSettings {
  institutionName: string;
  tagline: string;
  admissionStatusText: string;
  phone: string;
  email: string;
  address: string;
  officeHours: string;
  mapQuery: string;
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappChannelUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  facebookUrl: string;
  principalName: string;
  principalTitle: string;
  principalMessage: string;
  vicePrincipalName: string;
  vicePrincipalTitle: string;
  vicePrincipalMessage: string;
  historyText: string;
  missionText: string;
  visionText: string;
  feeNotice: string;
  eligibilitySchool: string;
  eligibilityCollege: string;
  updatedAt?: unknown;
}

export interface AdmissionEnquiry {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  section: 'school' | 'college';
  gradeOrProgram: string;
  previousSchool?: string;
  message?: string;
  website: string;
  status: 'new' | 'contacted' | 'archived';
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  website: string;
  status: 'new' | 'resolved';
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface NewsEvent {
  id: string;
  type: 'news' | 'event';
  title: string;
  date: string;
  eventTime?: string;
  location?: string;
  category: string;
  summary: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  published: boolean;
  authorUid: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export type GalleryCategory =
  | 'Campus'
  | 'Academics'
  | 'Labs & Library'
  | 'Events'
  | 'Videos';

export interface GalleryItem {
  id: string;
  mediaType: 'photo' | 'video';
  category: GalleryCategory;
  title: string;
  caption?: string;
  altText: string;
  url: string;
  includesStudents: boolean;
  consentConfirmed: boolean;
  authorUid: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  isDefaultAsset?: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: 'School' | 'College' | 'Administration';
  subject: string;
  qualification: string;
  photoUrl?: string;
  photoAlt?: string;
  displayOrder: number;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}
