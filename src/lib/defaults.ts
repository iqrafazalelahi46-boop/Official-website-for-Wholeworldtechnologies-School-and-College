import campusHero from '../assets/images/campus_hero_1798314661641.jpg';
import scienceLab from '../assets/images/science_lab_1798314662708.jpg';
import libraryInterior from '../assets/images/library_interior_1798314661657.jpg';
import auditoriumHall from '../assets/images/auditorium_hall_1798314662753.jpg';
import campusFacade from '../assets/images/campus_facade_1798314664310.jpg';
import computerLab from '../assets/images/computer_lab_1798315501003.jpg';
import lectureStudio from '../assets/images/lecture_studio_1798315503336.jpg';
import campusVideoThumb from '../assets/images/campus_video_thumb_1798315503115.jpg';
import wwtCrestLogo from '../assets/images/wwt_crest_logo_1798315500569.jpg';
import type { GalleryItem, SiteSettings } from './types';

export const CAMPUS_IMAGES = {
  hero: campusHero,
  scienceLab,
  library: libraryInterior,
  auditorium: auditoriumHall,
  facade: campusFacade,
  computerLab,
  lectureStudio,
  videoThumb: campusVideoThumb,
  crestLogo: wwtCrestLogo,
};

export interface CampusTourChapter {
  id: string;
  title: string;
  subtitle: string;
  durationSec: number;
  image: string;
  alt: string;
  motionClass: string;
}

export const CAMPUS_TOUR_CHAPTERS: CampusTourChapter[] = [
  {
    id: 'tour-plaza',
    title: '01. Campus Plaza & Architecture',
    subtitle: 'Evening view of the limestone colonnade and reflecting court across Wholeworldtechnologies School and College.',
    durationSec: 5,
    image: campusVideoThumb,
    alt: 'Wide golden-hour campus plaza with limestone colonnades and glass atrium',
    motionClass: 'animate-kenburns-in',
  },
  {
    id: 'tour-courtyard',
    title: '02. Main Courtyard & Walkways',
    subtitle: 'Quiet green walkways connecting our Matric, Intermediate, and BS academic wings.',
    durationSec: 5,
    image: campusHero,
    alt: 'Sunlit school and college campus courtyard walkway lined with trees',
    motionClass: 'animate-kenburns-pan',
  },
  {
    id: 'tour-cs-lab',
    title: '03. BS Computer Science & IT Lab',
    subtitle: 'Dedicated coding and software engineering workstations for BSCS, BSSE, BSIT, and ICS practicals.',
    durationSec: 5,
    image: computerLab,
    alt: 'Bright modern computer science lab with rows of monitors and navy chairs',
    motionClass: 'animate-kenburns-in',
  },
  {
    id: 'tour-science-lab',
    title: '04. Physics, Chemistry & Biology Lab',
    subtitle: 'Hands-on experimental lab space supporting Matric Science and FSc Pre-Medical / Pre-Engineering.',
    durationSec: 5,
    image: scienceLab,
    alt: 'School and college science laboratory with microscopes and workbenches',
    motionClass: 'animate-kenburns-pan',
  },
  {
    id: 'tour-lecture',
    title: '05. Smart Lecture Studio',
    subtitle: 'Tiered daylight classrooms built for focused Intermediate and Undergraduate seminars.',
    durationSec: 5,
    image: lectureStudio,
    alt: 'Tiered smart lecture classroom with wide screen and wood wall paneling',
    motionClass: 'animate-kenburns-in',
  },
  {
    id: 'tour-library',
    title: '06. Library & Study Hall',
    subtitle: 'Double-height quiet reading room with textbooks, journals, and research seating.',
    durationSec: 5,
    image: libraryInterior,
    alt: 'Warm oak double-height library with navy study chairs and brass lamps',
    motionClass: 'animate-kenburns-pan',
  },
  {
    id: 'tour-auditorium',
    title: '07. Auditorium & Convocation Hall',
    subtitle: 'Main gathering space for orientations, science exhibitions, parent seminars, and ceremonies.',
    durationSec: 5,
    image: auditoriumHall,
    alt: 'Curved timber college auditorium with tiered navy seating',
    motionClass: 'animate-kenburns-in',
  },
];

// Real contact & campus details provided by user; unprovided fields remain marked placeholders.
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  institutionName: 'Wholeworldtechnologies School and College',
  tagline: 'Matric, Intermediate, and BS academic pathways across Islamabad, Rawalpindi, and Lahore.',
  admissionStatusText: 'Admissions Open — Matric, Intermediate & BS Programs',
  phone: '03459991790',
  email: 'iqrafazalelahi46@gmail.com',
  address: 'Campuses: Islamabad, Rawalpindi, and Lahore',
  officeHours: 'Monday – Saturday, 8:00 AM – 2:30 PM',
  mapQuery: 'Islamabad, Rawalpindi, Lahore',
  whatsappNumber: '923459991790',
  whatsappMessage:
    'Hello Wholeworldtechnologies School and College, I would like information about Matric, Intermediate, or BS admissions.',
  whatsappChannelUrl: '',
  instagramUrl: '',
  instagramHandle: '[Instagram Handle]',
  youtubeUrl: '',
  youtubeVideoId: '',
  facebookUrl: '',
  principalName: 'Engr. Iqra Fazal Elahi',
  principalTitle: 'Principal, Wholeworldtechnologies School and College',
  principalMessage:
    'Welcome to Wholeworldtechnologies School and College. Every student enters our classrooms with distinct curiosity, strengths, and ambitions. Our responsibility is to pair strong academic fundamentals—from Matric science and arts through Intermediate and BS degrees—with practical laboratory work, ethical character, and consistent mentorship. Whether your family is joining us in Islamabad, Rawalpindi, or Lahore, we believe genuine progress happens when teachers, students, and parents communicate openly and work toward shared goals.',
  vicePrincipalName: 'Dr. Mansab Dar Khan',
  vicePrincipalTitle: 'Vice Principal, Wholeworldtechnologies School and College',
  vicePrincipalMessage:
    'Academic excellence requires both structure and care. Across our school, college, and undergraduate wings, we focus on disciplined attendance, clear concept building, regular formative assessment, and supportive academic guidance so students never feel left behind. We invite prospective parents and students to visit our office, review course pathways carefully, and ask every question before beginning their academic journey with us.',
  historyText:
    'Wholeworldtechnologies School and College brings together foundational schooling, higher secondary preparation, and undergraduate degree pathways under a single, coherent academic framework serving communities in Islamabad, Rawalpindi, and Lahore. Rather than treating technology and traditional scholarship as separate tracks, our curriculum emphasizes clear thinking, hands-on computing and laboratory fluency, and respectful campus culture across every stage of education.',
  missionText:
    'To provide accessible, structured, and forward-looking education across Matric, Intermediate, and BS programs—equipping students with strong analytical habits, practical technological literacy, and principled citizenship in close partnership with families.',
  visionText:
    'To be a trusted multi-campus school and college across Islamabad, Rawalpindi, and Lahore recognized for clarity of instruction, attentive mentorship, and graduates prepared to contribute thoughtfully to higher education, industry, and society.',
  feeNotice:
    'Fee structures vary by campus (Islamabad, Rawalpindi, or Lahore) and program level (Matric, Intermediate, or BS). For the current session tuition, laboratory, and admission schedule, please submit an enquiry form or contact our Admissions Office directly on WhatsApp (03459991790).',
  eligibilitySchool:
    'Completion of Grade 8 (middle school record / leaving certificate) for Matric Part I admission, or verified Part I record for transfers. Required documents include B-Form, parent/guardian CNIC copy, and recent photographs.',
  eligibilityCollege:
    'Intermediate (HSSC): Matriculation (SSC) result card in the relevant science, computer, or arts group. BS Degree Programs: Intermediate (HSSC) or equivalent qualification meeting the required subject prerequisites and admissions review.',
};

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'default-campus-plaza',
    mediaType: 'photo',
    category: 'Campus',
    title: 'Twilight Plaza & Colonnade',
    caption: 'Architectural campus preview — replace with official photos anytime in Admin Panel.',
    altText: 'Sweeping golden-hour view of limestone colonnades and deep navy glass atrium reflecting twilight sky',
    url: campusVideoThumb,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-campus-courtyard',
    mediaType: 'photo',
    category: 'Campus',
    title: 'Main Campus Courtyard',
    caption: 'Architectural campus preview — replace with official campus photography in Admin Panel.',
    altText: 'Sunlit limestone and navy modern school courtyard with walkways and manicured trees',
    url: campusHero,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-cs-lab',
    mediaType: 'photo',
    category: 'Labs & Library',
    title: 'BS Computer Science & IT Lab',
    caption: 'Programming and software lab preview supporting ICS, BSCS, BSSE, and BSIT programs.',
    altText: 'Sunlit computer science laboratory with oak desks, monitors, and ergonomic navy chairs',
    url: computerLab,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-science-lab',
    mediaType: 'photo',
    category: 'Labs & Library',
    title: 'Physics, Chemistry & Biology Lab',
    caption: 'Laboratory preview supporting Matric Science and FSc practical courses.',
    altText: 'Modern academic science laboratory with microscopes, glassware, and workbenches',
    url: scienceLab,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-lecture-studio',
    mediaType: 'photo',
    category: 'Academics',
    title: 'Smart Lecture Classroom',
    caption: 'Tiered lecture classroom for Intermediate and BS courses.',
    altText: 'Contemporary college lecture studio with tiered navy seating and wide presentation screen',
    url: lectureStudio,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-library',
    mediaType: 'photo',
    category: 'Labs & Library',
    title: 'Reading Room & Library',
    caption: 'Quiet research and textbook study hall.',
    altText: 'Bright double-height oak library with navy study chairs and brass reading lamps',
    url: libraryInterior,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-auditorium',
    mediaType: 'photo',
    category: 'Events',
    title: 'Auditorium & Lecture Hall',
    caption: 'Gathering hall for orientations, seminars, and academic events.',
    altText: 'Curved wood-paneled college auditorium with tiered navy seating and warm lighting',
    url: auditoriumHall,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
  {
    id: 'default-entrance',
    mediaType: 'photo',
    category: 'Academics',
    title: 'Main Academic Pavilion',
    caption: 'Exterior entrance preview — replace with official photography in Admin Panel.',
    altText: 'Modern glass and limestone academic entrance pavilion with landscaped stone steps',
    url: campusFacade,
    includesStudents: false,
    consentConfirmed: true,
    authorUid: 'system',
    isDefaultAsset: true,
  },
];

export interface CourseProgram {
  id: string;
  level: string;
  duration: string;
  summary: string;
  subjects: string[];
}

export const MATRIC_PROGRAMS: CourseProgram[] = [
  {
    id: 'matric-cs',
    level: 'Matric — Science (Computer Science)',
    duration: '2 Years · Grades 9 & 10 (SSC)',
    summary: 'Strong foundation in computing, analytical mathematics, and core physical sciences preparing students for ICS and FSc Pre-Engineering.',
    subjects: [
      'Computer Science',
      'Mathematics',
      'Physics',
      'Chemistry',
      'English',
      'Urdu',
      'Islamiyat',
      'Pakistan Studies',
      'Tarjuma-tul-Quran',
    ],
  },
  {
    id: 'matric-bio',
    level: 'Matric — Science (Biology)',
    duration: '2 Years · Grades 9 & 10 (SSC)',
    summary: 'Comprehensive laboratory-backed science track building readiness for FSc Pre-Medical and life sciences.',
    subjects: [
      'Biology',
      'Mathematics',
      'Physics',
      'Chemistry',
      'English',
      'Urdu',
      'Islamiyat',
      'Pakistan Studies',
      'Tarjuma-tul-Quran',
    ],
  },
  {
    id: 'matric-arts',
    level: 'Matric — Arts / General Group',
    duration: '2 Years · Grades 9 & 10 (SSC)',
    summary: 'Balanced humanities and applied subjects developing communication, civic awareness, and practical literacy.',
    subjects: [
      'General Science',
      'General Mathematics',
      'English',
      'Urdu',
      'Islamiyat & Pakistan Studies',
      'Electives: Civics, Education, Economics or Computer Studies',
    ],
  },
];

export const INTERMEDIATE_PROGRAMS: CourseProgram[] = [
  {
    id: 'inter-pre-med',
    level: 'FSc Pre-Medical',
    duration: '2 Years · Grades 11 & 12 (HSSC)',
    summary: 'Intensive biology, chemistry, and physics track geared toward medical, dental, pharmacy, and allied health university admissions.',
    subjects: [
      'Biology',
      'Physics',
      'Chemistry',
      'English',
      'Urdu',
      'Islamiyat (Part I) & Pakistan Studies (Part II)',
    ],
  },
  {
    id: 'inter-pre-eng',
    level: 'FSc Pre-Engineering',
    duration: '2 Years · Grades 11 & 12 (HSSC)',
    summary: 'Quantitative track covering higher mathematics, physics, and chemistry for engineering, architecture, and technology degrees.',
    subjects: [
      'Mathematics',
      'Physics',
      'Chemistry',
      'English',
      'Urdu',
      'Islamiyat (Part I) & Pakistan Studies (Part II)',
    ],
  },
  {
    id: 'inter-ics',
    level: 'ICS (Computer Science)',
    duration: '2 Years · Grades 11 & 12 (HSSC)',
    summary: 'Computing-focused intermediate program preparing students directly for BS Computer Science, Software Engineering, and IT.',
    subjects: [
      'Computer Science',
      'Mathematics',
      'Physics / Statistics / Economics (choose one)',
      'English',
      'Urdu',
      'Islamiyat (Part I) & Pakistan Studies (Part II)',
    ],
  },
  {
    id: 'inter-icom',
    level: 'I.Com (Commerce)',
    duration: '2 Years · Grades 11 & 12 (HSSC)',
    summary: 'Business and financial fundamentals designed for future pathways in accounting, finance, economics, and management.',
    subjects: [
      'Principles of Accounting',
      'Principles of Economics',
      'Business Mathematics & Statistics',
      'Principles of Commerce & Banking',
      'Commercial Geography',
      'English, Urdu, Islamiyat & Pakistan Studies',
    ],
  },
  {
    id: 'inter-fa',
    level: 'FA (Humanities)',
    duration: '2 Years · Grades 11 & 12 (HSSC)',
    summary: 'Flexible arts and social sciences program supporting degrees in education, literature, psychology, media, and law.',
    subjects: [
      'English & Urdu Compulsory',
      'Islamiyat & Pakistan Studies',
      'Elective Group: Education, Civics, Sociology, Economics, Psychology, or Fine Arts',
    ],
  },
];

export const BS_PROGRAMS: CourseProgram[] = [
  {
    id: 'bs-cs',
    level: 'BS Computer Science (BSCS)',
    duration: '4 Years · 8 Semesters',
    summary: 'Core computing theory, programming, systems architecture, databases, and applied software development.',
    subjects: [
      'Programming Fundamentals',
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Database Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
      'Artificial Intelligence',
      'Web Technologies',
      'Calculus, Linear Algebra & Discrete Structures',
      'Final Year Project',
    ],
  },
  {
    id: 'bs-se',
    level: 'BS Software Engineering (BSSE)',
    duration: '4 Years · 8 Semesters',
    summary: 'Systematic engineering of reliable web, mobile, and enterprise software systems from requirements through testing.',
    subjects: [
      'Software Requirements Engineering',
      'Software Design & Architecture',
      'Software Construction & Testing',
      'Data Structures & Algorithms',
      'Web & Mobile App Development',
      'Database Systems',
      'Human-Computer Interaction',
      'Software Project Management',
      'Cloud Computing & DevOps Basics',
      'Capstone Project',
    ],
  },
  {
    id: 'bs-it',
    level: 'BS Information Technology (BSIT)',
    duration: '4 Years · 8 Semesters',
    summary: 'Practical IT infrastructure, networking, cybersecurity, cloud operations, and enterprise database administration.',
    subjects: [
      'IT Infrastructure & Operating Systems',
      'System & Network Administration',
      'Cybersecurity Fundamentals',
      'Database Administration',
      'Web Systems & Engineering',
      'Enterprise Information Systems',
      'Cloud Infrastructure',
      'Technical & Business Writing',
      'Final Year Project',
    ],
  },
  {
    id: 'bs-ai',
    level: 'BS Artificial Intelligence / Data Science',
    duration: '4 Years · 8 Semesters',
    summary: 'Mathematical modeling, Python programming, machine learning, and data analytics for modern intelligent systems.',
    subjects: [
      'Programming with Python',
      'Probability & Statistics',
      'Linear Algebra & Calculus',
      'Data Structures & Algorithms',
      'Machine Learning',
      'Deep Learning Fundamentals',
      'Data Mining & Visualization',
      'Natural Language Processing',
      'AI Ethics & Research Project',
    ],
  },
  {
    id: 'bs-bba',
    level: 'BBA (Business Administration)',
    duration: '4 Years · 8 Semesters',
    summary: 'Management, accounting, marketing, finance, and entrepreneurship preparing graduates for modern organizations.',
    subjects: [
      'Principles of Management',
      'Financial & Cost Accounting',
      'Microeconomics & Macroeconomics',
      'Marketing Management',
      'Corporate Finance',
      'Human Resource Management',
      'Business Analytics & Statistics',
      'Strategic Management & Capstone',
    ],
  },
  {
    id: 'bs-eng-math',
    level: 'BS English & BS Mathematics',
    duration: '4 Years · 8 Semesters',
    summary: 'Foundational academic degree pathways in English literature/linguistics and pure/applied mathematics.',
    subjects: [
      'BS English: Academic Writing, Linguistics, Classical & Modern Literature, Phonetics, Research Methodology',
      'BS Mathematics: Calculus, Differential Equations, Real & Complex Analysis, Linear Algebra, Numerical Analysis',
      'General Education & Communication Electives',
    ],
  },
];

export const ALL_ADMISSION_PROGRAM_OPTIONS = [
  ...MATRIC_PROGRAMS.map((p) => ({ group: 'Matric (SSC)', label: p.level, section: 'school' as const })),
  ...INTERMEDIATE_PROGRAMS.map((p) => ({ group: 'Intermediate (HSSC)', label: p.level, section: 'college' as const })),
  ...BS_PROGRAMS.map((p) => ({ group: 'BS Programs (4-Year)', label: p.level, section: 'college' as const })),
];

export const REQUIRED_DOCUMENTS = [
  'Completed admission enquiry or application form',
  'Copy of student birth certificate or B-Form / CNIC',
  'Copy of parent/guardian CNIC',
  'Recent passport-size photographs of the student',
  'Previous school leaving certificate / transcript (for Matric transfers)',
  'Matric (SSC) result card / certificate (for Intermediate admissions)',
  'Intermediate (HSSC) result card / certificate (for BS admissions)',
];
