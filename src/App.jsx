import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabaseClient';
import {
  Home,
  BookOpen,
  Library,
  Layers,
  CalendarDays,
  Info,
  Mail,
  ShieldCheck,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  MapPin,
  CalendarClock,
  Phone,
  Globe,
  MessageCircle,
  Award,
  FileText,
  Download,
  Users,
  CheckCircle2,
  Sparkles,
  Plus,
  ExternalLink,
  ArrowRight,
  Clock,
  Send,
  BookMarked,
  FileCheck2,
  PenTool,
  Languages,
  GraduationCap,
  Shield,
  HelpCircle,
  Filter,
  BarChart3,
  Inbox,
  Settings,
  DownloadCloud,
} from 'lucide-react';

// ============================================================================
// TRANSLATIONS (English & Indonesian)
// ============================================================================
const I18N = {
  en: {
    topPublishing: 'Publishing',
    topResearch: 'Research',
    topServices: 'Academic Services',
    home: 'Home',
    journals: 'Journals',
    books: 'Books',
    proceedings: 'Proceedings',
    events: 'Events',
    about: 'About',
    contact: 'Contact',
    admin: 'Admin',
    heroSubtitle:
      'A publishing platform for scientific journals, books, proceedings, and scholarly communication in various fields of science.',
    exploreJournals: 'Explore Journals',
    submitManuscript: 'Submit Manuscript',
    ourJournals: 'OUR JOURNALS',
    ourJournalsSub: 'Explore our peer-reviewed journals published by Lontares Akademia Nusantara.',
    viewJournal: 'View Journal',
    servicesStrip: [
      { title: 'Peer-Reviewed Journals', sub: 'Double-blind review & DOI' },
      { title: 'Academic Books', sub: 'Monographs, textbooks & ISBN' },
      { title: 'Conference Proceedings', sub: 'Indexed seminar publications' },
      { title: 'Scholarly Services', sub: 'Proofreading, layout & editing' },
    ],
    latestNews: 'Latest News & Call for Papers',
    statsTitle: 'Publishing Impact',
    ctaTitle: 'Ready to Publish Your Research With Us?',
    ctaSub:
      'Join scholars, lecturers, and researchers across Indonesia publishing high-quality peer-reviewed works.',
    publishBookBtn: 'Publish Your Book',
    contactUsBtn: 'Contact Editorial Office',
    footerAbout:
      'PT Lontares Akademia Nusantara is an academic publishing platform dedicated to peer-reviewed scientific journals, scholarly books, conference proceedings, and research communication services across Indonesia.',
  },
  id: {
    topPublishing: 'Penerbitan',
    topResearch: 'Riset',
    topServices: 'Layanan Akademik',
    home: 'Beranda',
    journals: 'Jurnal',
    books: 'Buku',
    proceedings: 'Prosiding',
    events: 'Agenda',
    about: 'Tentang',
    contact: 'Kontak',
    admin: 'Admin',
    heroSubtitle:
      'Platform penerbitan jurnal ilmiah, buku akademik, prosiding konferensi, dan komunikasi ilmiah di berbagai bidang ilmu.',
    exploreJournals: 'Jelajahi Jurnal',
    submitManuscript: 'Kirim Naskah',
    ourJournals: 'JURNAL KAMI',
    ourJournalsSub: 'Jelajahi jurnal peer-reviewed yang diterbitkan oleh Lontares Akademia Nusantara.',
    viewJournal: 'Lihat Jurnal',
    servicesStrip: [
      { title: 'Jurnal Peer-Reviewed', sub: 'Review double-blind & DOI' },
      { title: 'Buku Akademik', sub: 'Monograf, buku ajar & ISBN' },
      { title: 'Prosiding Konferensi', sub: 'Publikasi seminar terindeks' },
      { title: 'Layanan Ilmiah', sub: 'Proofreading, layout & editing' },
    ],
    latestNews: 'Berita Terbaru & Call for Papers',
    statsTitle: 'Dampak Penerbitan',
    ctaTitle: 'Siap Menerbitkan Riset Anda Bersama Kami?',
    ctaSub:
      'Bergabunglah bersama dosen, peneliti, dan akademisi di seluruh Indonesia dalam mempublikasikan karya ilmiah berkualitas.',
    publishBookBtn: 'Terbitkan Buku Anda',
    contactUsBtn: 'Hubungi Redaksi',
    footerAbout:
      'PT Lontares Akademia Nusantara adalah platform penerbitan akademik yang berdedikasi pada jurnal ilmiah peer-reviewed, buku akademik, prosiding konferensi, dan layanan komunikasi ilmiah di Indonesia.',
  },
};

// ============================================================================
// INITIAL SAMPLE DATA
// ============================================================================
const INITIAL_JOURNALS = [
  {
    id: 'physora',
    code: 'PHYSORA',
    title: 'Journal of Physics, Science and Applied Research',
    eIssn: 'xxxx-xxxx',
    pIssn: 'xxxx-xxxx',
    frequency: 'Biannual (February & August)',
    accent: 'from-sky-600 via-blue-700 to-navy',
    badge: 'Science & Physics',
    coverTag: 'PHYSICS • APPLIED SCIENCE',
    cover: '/journal-physora.jpg',
    ojsUrl: 'https://lontares.com/index.php/ip',
    description:
      'PHYSORA publishes original peer-reviewed research articles, review papers, and technical notes in theoretical physics, applied physics, instrumentation, renewable energy, and imaging science.',
    aimsScope: [
      'Physics Education & Curriculum Innovation',
      'Applied & Experimental Physics',
      'Instrumentation & Sensor Systems',
      'Renewable Energy & Material Science',
      'Imaging Science & Computational Physics',
    ],
    editorialBoard: [
      { name: 'Prof. Dr. Micho Solomon', role: 'Editor-in-Chief', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micha Filmon, M.Si.', role: 'Managing Editor', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micky Philemon, M.Sc.', role: 'Associate Editor', affiliation: 'Lontares Akademia Nusantara' },
    ],
    apc: 'IDR 750.000 (National) / USD 50 (International)',
    indexing: ['Google Scholar', 'Garuda', 'Crossref (DOI)', 'Dimensions'],
    issues: [
      { vol: 'Vol. 1 No. 1 (February 2026)', articles: 6 },
      { vol: 'Vol. 1 No. 2 (August 2026)', articles: 7 },
    ],
  },
  {
    id: 'theonika',
    code: 'THEONIKA',
    title: 'Journal of Theology and Christian Education',
    eIssn: 'xxxx-xxxx',
    pIssn: 'xxxx-xxxx',
    frequency: 'Biannual (April & October)',
    accent: 'from-purple-700 via-indigo-800 to-slate-900',
    badge: 'Theology & Education',
    coverTag: 'THEOLOGY • CHRISTIAN ED.',
    cover: '/journal-theonika.jpg',
    ojsUrl: 'https://lontares.com/index.php/theonika',
    description:
      'THEONIKA is a scholarly forum dedicated to constructive theology, biblical studies, contextual missiology, church history, and Christian religious education in Indonesia and Southeast Asia.',
    aimsScope: [
      'Biblical Studies & Hermeneutics',
      'Systematic & Contextual Theology',
      'Christian Religious Education',
      'Church History & Missiology',
      'Pastoral Counseling & Ethics',
    ],
    editorialBoard: [
      { name: 'Prof. Dr. Micho Solomon', role: 'Editor-in-Chief', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micha Filmon, M.Si.', role: 'Managing Editor', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micky Philemon, M.Sc.', role: 'Associate Editor', affiliation: 'Lontares Akademia Nusantara' },
    ],
    apc: 'IDR 500.000 (National) / USD 35 (International)',
    indexing: ['Google Scholar', 'Garuda', 'Crossref (DOI)', 'Moraref'],
    issues: [
      { vol: 'Vol. 1 No. 1 (April 2026)', articles: 6 },
      { vol: 'Vol. 1 No. 2 (October 2026)', articles: 5 },
    ],
  },
  {
    id: 'karang',
    code: 'KARANG',
    title: 'Kinesiology and Research on Activities for Next Generation',
    eIssn: 'xxxx-xxxx',
    pIssn: 'xxxx-xxxx',
    frequency: 'Biannual (March & September)',
    accent: 'from-emerald-600 via-teal-700 to-cyan-900',
    badge: 'Kinesiology & Sports',
    coverTag: 'KINESIOLOGY • NEXT GEN',
    cover: '/journal-karang.jpg',
ojsUrl: 'https://lontares.com/index.php/KARANG',
    description:
      'KARANG disseminates empirical research on physical education, sports science, motor development, youth physical activity, biomechanics, and community health promotion.',
    aimsScope: [
      'Physical Education & Pedagogy',
      'Sports Science & Biomechanics',
      'Youth Physical Activity & Motor Skills',
      'Exercise Physiology & Fitness',
      'Adaptive Sports & Recreation',
    ],
    editorialBoard: [
      { name: 'Prof. Dr. Micho Solomon', role: 'Editor-in-Chief', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micha Filmon, M.Si.', role: 'Managing Editor', affiliation: 'Lontares Akademia Nusantara' },
      { name: 'Dr. Micky Philemon, M.Sc.', role: 'Associate Editor', affiliation: 'Lontares Akademia Nusantara' },
    ],
    apc: 'IDR 600.000 (National) / USD 40 (International)',
    indexing: ['Google Scholar', 'Garuda', 'Crossref (DOI)', 'Copernicus'],
    issues: [
      { vol: 'Vol. 1 No. 1 (March 2026)', articles: 8 },
      { vol: 'Vol. 1 No. 2 (September 2026)', articles: 6 },
    ],
  },
];

const INITIAL_BOOKS = [
  {
    id: 'b1',
    title: 'Fisika Energi Terbarukan untuk Kepulauan Timur',
    author: 'Dr. Hendrikus Bria & Tim',
    isbn: '978-623-XXXX-01-4',
    year: 2026,
    category: 'Science & Technology',
    pages: 248,
    price: 'Rp 125.000',
    accent: 'from-sky-700 to-navy',
    synopsis:
      'Membahas potensi energi surya, angin, dan arus laut di wilayah Nusa Tenggara Timur dengan pendekatan fisika terapan dan studi kasus nyata.',
  },
  {
    id: 'b2',
    title: 'Teologi Kontekstual & Pendidikan Kristen Abad 21',
    author: 'Dr. Markus Ndolu, M.Th.',
    isbn: '978-623-XXXX-02-1',
    year: 2026,
    category: 'Theology & Education',
    pages: 212,
    price: 'Rp 110.000',
    accent: 'from-purple-800 to-indigo-950',
    synopsis:
      'Kajian komprehensif mengenai relevansi nilai-nilai teologi Kristen dalam merancang kurikulum pendidikan yang inklusif dan transformatif.',
  },
  {
    id: 'b3',
    title: 'Dasar-Dasar Kinesiologi & Kebugaran Generasi Muda',
    author: 'Dr. Lukas M. Bapa, M.Pd.',
    isbn: '978-623-XXXX-03-8',
    year: 2025,
    category: 'Sports & Health',
    pages: 196,
    price: 'Rp 98.000',
    accent: 'from-emerald-700 to-teal-950',
    synopsis:
      'Buku ajar praktis bagi mahasiswa pendidikan jasmani, pelatih olahraga, dan guru dalam memahami biomekanika serta aktivitas fisik anak dan remaja.',
  },
  {
    id: 'b4',
    title: 'Metodologi Riset & Penulisan Artikel Jurnal Internasional',
    author: 'Dr. Rina Wulandari, M.Si.',
    isbn: '978-623-XXXX-04-5',
    year: 2026,
    category: 'Research Methodology',
    pages: 274,
    price: 'Rp 135.000',
    accent: 'from-amber-600 to-navy',
    synopsis:
      'Panduan langkah demi langkah menyusun proposal riset, manajemen referensi, analisis data, hingga strategi menembus jurnal bereputasi.',
  },
];

const INITIAL_PROCEEDINGS = [
  {
    id: 'p1',
    title: 'Proceedings of the 1st International Conference on Applied Science & Island Sustainability (ICASIS 2026)',
    conference: 'ICASIS 2026 — Kupang',
    year: 2026,
    isbn: '978-623-XXXX-10-6',
    articles: 42,
  },
  {
    id: 'p2',
    title: 'Prosiding Seminar Nasional Teologi, Pendidikan & Karakter Bangsa (SNTPKB 2026)',
    conference: 'SNTPKB 2026 — Hybrid',
    year: 2026,
    isbn: '978-623-XXXX-11-3',
    articles: 35,
  },
  {
    id: 'p3',
    title: 'Proceedings of the National Symposium on Kinesiology & Physical Education (NSKPE 2025)',
    conference: 'NSKPE 2025 — Kupang',
    year: 2025,
    isbn: '978-623-XXXX-12-0',
    articles: 28,
  },
];

const INITIAL_EVENTS = [
  {
    id: 'e1',
    title: 'Workshop Penulisan Artikel Ilmiah Terindeks Sinta & Scopus',
    date: 'Jan 24, 2027',
    time: '09:00 - 15:00 WITA',
    location: 'Zoom Meeting & Kupang Office',
    type: 'Workshop',
    status: 'Upcoming',
    description:
      'Pelatihan intensif teknik penulisan naskah ilmiah, pemilihan jurnal target, dan strategi lolos peer-review bersama editor berpengalaman.',
  },
  {
    id: 'e2',
    title: 'International Conference on Applied Science & Island Sustainability (ICASIS 2027)',
    date: 'Mar 12, 2027',
    time: '08:00 - 17:00 WITA',
    location: 'Hotel Aston Kupang & Hybrid',
    type: 'Conference',
    status: 'Upcoming',
    description:
      'Konferensi internasional tahunan yang mempertemukan peneliti fisika, sains terapan, energi terbarukan, dan keberlanjutan wilayah kepulauan.',
  },
  {
    id: 'e3',
    title: 'Seminar Nasional Pendidikan Jasmani & Aktivitas Fisik Anak',
    date: 'Sep 18, 2026',
    time: '08:30 - 16:00 WITA',
    location: 'Kupang, NTT',
    type: 'Seminar',
    status: 'Past',
    description:
      'Diskusi nasional mengenai inovasi pembelajaran PJOK dan penguatan kebugaran jasmani bagi generasi muda Indonesia.',
  },
];

const SCHOLARLY_SERVICES = [
  {
    id: 'proofreading',
    title: 'Academic Proofreading',
    icon: FileCheck2,
    desc: 'Grammar, spelling, punctuation, and academic tone correction by native-level editors for Indonesian and English manuscripts.',
    price: 'From IDR 350.000',
  },
  {
    id: 'editing',
    title: 'Substantive Editing',
    icon: PenTool,
    desc: 'Comprehensive structural, clarity, coherence, and argumentation review aligned with target journal author guidelines.',
    price: 'From IDR 600.000',
  },
  {
    id: 'layout',
    title: 'Layout & Typesetting',
    icon: Layers,
    desc: 'Professional journal and book layout using InDesign/LaTeX ready for both print and digital OJS publication.',
    price: 'From IDR 500.000',
  },
  {
    id: 'isbn-doi',
    title: 'ISBN & DOI Assistance',
    icon: BookMarked,
    desc: 'End-to-end administrative assistance for National Library ISBN registration, Crossref DOI minting, and metadata.',
    price: 'From IDR 250.000',
  },
  {
    id: 'cover-design',
    title: 'Book & Journal Cover Design',
    icon: Sparkles,
    desc: 'Modern, authoritative academic cover designs tailored to your discipline, brand identity, and print specifications.',
    price: 'From IDR 400.000',
  },
  {
    id: 'similarity',
    title: 'Similarity Check (Turnitin)',
    icon: Shield,
    desc: 'Official similarity screening report with practical paraphrasing guidance to ensure publication ethics compliance.',
    price: 'From IDR 50.000',
  },
  {
    id: 'translation',
    title: 'Academic Translation',
    icon: Languages,
    desc: 'Accurate Indonesian ↔ English translation preserving disciplinary terminology and scholarly nuance.',
    price: 'From IDR 120 / word',
  },
  {
    id: 'workshop',
    title: 'Academic Writing Workshop',
    icon: GraduationCap,
    desc: 'In-house institutional training for lecturers and graduate students on scientific writing, OJS management, and ethics.',
    price: 'Custom Quote',
  },
];

const NEWS_ITEMS = [
  {
    id: 'n1',
    tag: 'Call for Papers',
    date: 'Dec 10, 2026',
    title: 'PHYSORA Vol. 2 No. 1 (February 2027) Now Accepting Submissions',
    excerpt: 'Submit your original research in physics education, applied physics, and renewable energy before January 15, 2027.',
    target: 'physora',
  },
  {
    id: 'n2',
    tag: 'Announcement',
    date: 'Dec 04, 2026',
    title: 'Lontares Akademia Nusantara Opens Book Publishing Grants 2027',
    excerpt: 'Lecturers and researchers are invited to submit textbook and monograph proposals for our subsidized ISBN publishing track.',
    target: 'books',
  },
  {
    id: 'n3',
    tag: 'Call for Papers',
    date: 'Nov 28, 2026',
    title: 'THEONIKA & KARANG Open Special Issue on Education Innovation',
    excerpt: 'Peer-reviewed interdisciplinary papers on contextual pedagogy and youth development are welcome.',
    target: 'theonika',
  },
];

const FAQS = [
  {
    q: 'How do I submit an article to PHYSORA, THEONIKA, or KARANG?',
    a: 'Open the target journal detail page and click the "Submit Article" button. Fill in the manuscript details and our editorial office will send confirmation and review updates to your email.',
  },
  {
    q: 'What is the peer-review process used by Lontares journals?',
    a: 'All journals apply a rigorous Double-Blind Peer Review policy involving at least two independent reviewers. Typical first decision takes 3–6 weeks.',
  },
  {
    q: 'How long does it take to publish an academic book with ISBN?',
    a: 'From final manuscript approval, editing, layout, cover design, to ISBN issuance takes approximately 4–6 weeks depending on page count and package.',
  },
  {
    q: 'Do you provide Open Access publication?',
    a: 'Yes. All Lontares Akademia Nusantara journals follow an Open Access policy under Creative Commons Attribution (CC BY) to maximize global research visibility.',
  },
];

// ============================================================================
// BRAND LOGO COMPONENT
// ============================================================================
const BrandLogo = ({ dark = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-3 group focus:outline-none text-left"
  >
    <svg
      viewBox="0 0 64 52"
      className="w-11 h-9 sm:w-12 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 12C14 10 24 12 31 18V46C24 40 14 38 6 40V12Z"
        fill={dark ? '#1A447A' : '#FFFFFF'}
        stroke={dark ? '#F4B400' : '#0D2C54'}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 12C50 10 40 12 33 18V46C40 40 50 38 58 40V12Z"
        fill={dark ? '#1A447A' : '#FFFFFF'}
        stroke={dark ? '#F4B400' : '#0D2C54'}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M19 10L32 3L45 10L32 16L19 10Z" fill="#F4B400" />
      <circle cx="32" cy="18" r="2.3" fill="#F4B400" />
    </svg>
    <div className="border-l-2 border-[#F4B400] pl-3 leading-tight">
      <div
        className={`font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight ${
          dark ? 'text-white' : 'text-[#0D2C54]'
        }`}
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        LONTARES
      </div>
      <div
        className="font-bold text-[11px] sm:text-xs md:text-sm tracking-wide text-[#F4B400]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        AKADEMIA NUSANTARA
      </div>
      <div
        className={`text-[9px] sm:text-[10px] md:text-[11px] font-medium ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        Academic Publishing and Scholarly Communication
      </div>
    </div>
  </button>
);

// ============================================================================
// JOURNAL COVER MOCKUP COMPONENT
// ============================================================================
const JournalCover = ({ journal, size = 'md' }) => {
  const sizeClass =
    size === 'lg'
      ? 'w-44 h-60 sm:w-52 sm:h-72'
      : size === 'sm'
      ? 'w-20 h-28'
      : 'w-28 h-40 sm:w-32 sm:h-44';

  if (journal.cover) {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-xl overflow-hidden shadow-md border border-slate-200 bg-white`}
      >
        <img
          src={journal.cover}
          alt={`Cover ${journal.code}`}
          className="w-full h-full object-contain bg-white"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-xl bg-gradient-to-br ${
        journal.accent || 'from-[#0D2C54] to-[#1A447A]'
      } p-3 flex flex-col justify-between text-white shadow-md relative overflow-hidden`}
    >
      <div className="relative z-10">
        <div className="font-heading font-extrabold text-sm sm:text-base leading-tight">
          {journal.code}
        </div>
        <div className="w-8 h-1 bg-[#F4B400] rounded-full mt-1.5" />
      </div>
      <div className="relative z-10">
        <div className="text-[7px] sm:text-[8px] uppercase tracking-wider text-white/85 leading-tight">
          {journal.coverTag}
        </div>
        <div className="mt-1.5 text-[7px] text-[#F4B400] font-semibold">
          e-ISSN: {journal.eIssn}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const [page, setPage] = useState('home'); // home | journals | journal-detail | books | publish-book | proceedings | events | about | services | contact | admin
  const [selectedJournalId, setSelectedJournalId] = useState('physora');
  const [journalTab, setJournalTab] = useState('aims');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [now, setNow] = useState(new Date());

  // Data state (editable from Admin)
  const [journals, setJournals] = useState(INITIAL_JOURNALS);
  const [books, setBooks] = useState([]);
  const [proceedings] = useState(INITIAL_PROCEEDINGS);
  const [events] = useState(INITIAL_EVENTS);

  // Filters & UI state
  const [journalQuery, setJournalQuery] = useState('');
  const [bookQuery, setBookQuery] = useState('');
  const [bookCategory, setBookCategory] = useState('All');
  const [eventFilter, setEventFilter] = useState('All');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Modals
  const [activeModal, setActiveModal] = useState(null); // { type: 'submit-article' | 'event-reg' | 'service-req', item }
  const [adminTab, setAdminTab] = useState('dashboard'); // dashboard | journals | books | inbox

  // Inbox (stores submissions, contact messages, service requests, event regs)
  const [inbox, setInbox] = useState([
    {
      id: 'INB-101',
      type: 'Manuscript',
      sender: 'Dr. Michael',
      email: 'michael@lontares.ac.id',
      subject: 'PHYSORA: Solar Microgrid Modeling in Flores Island',
      date: 'Dec 20, 2026',
      status: 'New',
    },
    {
      id: 'INB-102',
      type: 'Service',
      sender: 'Anika, M.Pd.',
      email: 'anika@lontares.ac.id',
      subject: 'Academic Proofreading — English Manuscript (4,200 words)',
      date: 'Dec 19, 2026',
      status: 'Processing',
    },
    {
      id: 'INB-103',
      type: 'Contact',
      sender: 'LPPM Universitas Lontares',
      email: 'lppm@lontares.ac.id',
      subject: 'Partnership Inquiry for National Seminar Proceedings',
      date: 'Dec 18, 2026',
      status: 'Completed',
    },
  ]);

  // Add Journal Form in Admin
  const [newJournal, setNewJournal] = useState({
    
    code: '',
    title: '',
    badge: '',
    description: '',
    apc: 'IDR 600.000',
  });
// Supabase Auth State (Admin)
  const [session, setSession] = useState(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Edit Journal State
  const [editingJournalId, setEditingJournalId] = useState(null);

  // Books CRUD State (ubah const [books] = useState(INITIAL_BOOKS) menjadi setBooks)
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    year: new Date().getFullYear().toString(),
    isbn: '',
    category: 'Science & Technology',
    price: '',
    synopsis: '',
  });
  const [editingBookId, setEditingBookId] = useState(null);
  useEffect(() => {
    // 1. Cek sesi login admin
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // 2. Ambil data Journals & Books dari Supabase
    const fetchData = async () => {
      const { data: jData } = await supabase
        .from('journals')
        .select('*')
        .order('created_at', { ascending: true });
      if (jData && jData.length > 0) setJournals(jData);

      const { data: bData } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });
      if (bData && bData.length > 0) setBooks(bData);
    };

    fetchData();
    return () => subscription.unsubscribe();
  }, []);


  const t = I18N[lang];

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Load Poppins & Inter fonts cleanly
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (targetPage, journalId = null) => {
    setPage(targetPage);
    if (journalId) {
      setSelectedJournalId(journalId);
      setJournalTab('aims');
    }
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formattedDate = now.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const selectedJournal = useMemo(
    () => journals.find((j) => j.id === selectedJournalId) || journals[0],
    [journals, selectedJournalId]
  );

  const filteredJournals = useMemo(
    () =>
      journals.filter(
        (j) =>
          j.code.toLowerCase().includes(journalQuery.toLowerCase()) ||
          j.title.toLowerCase().includes(journalQuery.toLowerCase()) ||
          j.badge.toLowerCase().includes(journalQuery.toLowerCase())
      ),
    [journals, journalQuery]
  );

  const bookCategories = ['All', ...new Set(books.map((b) => b.category))];
  const filteredBooks = useMemo(
    () =>
      books.filter((b) => {
        const matchCat = bookCategory === 'All' || b.category === bookCategory;
        const matchQ =
          b.title.toLowerCase().includes(bookQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(bookQuery.toLowerCase()) ||
          b.isbn.toLowerCase().includes(bookQuery.toLowerCase());
        return matchCat && matchQ;
      }),
    [books, bookCategory, bookQuery]
  );

  const filteredEvents = useMemo(
    () =>
      events.filter((e) => eventFilter === 'All' || e.status === eventFilter),
    [events, eventFilter]
  );

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return { journals: [], books: [], events: [], news: [] };
    return {
      journals: journals.filter(
        (j) => j.code.toLowerCase().includes(q) || j.title.toLowerCase().includes(q)
      ),
      books: books.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      ),
      events: events.filter((e) => e.title.toLowerCase().includes(q)),
      news: NEWS_ITEMS.filter((n) => n.title.toLowerCase().includes(q)),
    };
  }, [globalQuery, journals, books, events]);

  const addToInbox = (type, sender, email, subject) => {
    const nextId = `INB-${101 + inbox.length}`;
    setInbox((prev) => [
      {
        id: nextId,
        type,
        sender,
        email,
        subject,
        date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'New',
      },
      ...prev,
    ]);
  };

  const toggleInboxStatus = (id) => {
    const order = ['New', 'Processing', 'Completed'];
    setInbox((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: next };
      })
    );
  };

  const exportInboxCSV = () => {
    const headers = ['ID,Type,Sender,Email,Subject,Date,Status'];
    const rows = inbox.map(
      (i) =>
        `"${i.id}","${i.type}","${i.sender}","${i.email}","${i.subject.replace(/"/g, '""')}","${i.date}","${i.status}"`
    );
    const blob = new Blob([[...headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lontares-inbox.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Inbox exported to lontares-inbox.csv');
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail,
      password: authPassword,
    });
    setAuthLoading(false);
    if (error) {
      showToast(`Login gagal: ${error.message}`, 'error');
    } else {
      showToast('Berhasil login sebagai Administrator!');
      setAuthPassword('');
    }
  };

  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
    showToast('Anda telah keluar dari mode Admin.');
  };

  // --- CRUD JURNAL ---
  const handleSaveJournal = async (e) => {
    e.preventDefault();
    if (!newJournal.code || !newJournal.title) return;

    const payload = {
      code: newJournal.code.toUpperCase(),
      title: newJournal.title,
      badge: newJournal.badge || 'Multidisciplinary',
      description: newJournal.description || '',
      apc: newJournal.apc || 'IDR 600.000',
    };

    if (editingJournalId) {
      const { error } = await supabase
        .from('journals')
        .update(payload)
        .eq('id', editingJournalId);
      if (error) return showToast(`Gagal update: ${error.message}`, 'error');
      setJournals((prev) =>
        prev.map((j) => (j.id === editingJournalId ? { ...j, ...payload } : j))
      );
      showToast(`Jurnal ${payload.code} berhasil diperbarui!`);
      setEditingJournalId(null);
    } else {
      const { data, error } = await supabase
        .from('journals')
        .insert([payload])
        .select()
        .single();
      if (error) return showToast(`Gagal menambah: ${error.message}`, 'error');
      setJournals((prev) => [...prev, data]);
      showToast(`Jurnal ${payload.code} berhasil ditambahkan!`);
    }
    setNewJournal({ code: '', title: '', badge: '', description: '', apc: 'IDR 600.000' });
  };

  const handleDeleteJournal = async (id, code) => {
    if (!window.confirm(`Yakin ingin menghapus jurnal ${code}?`)) return;
    const { error } = await supabase.from('journals').delete().eq('id', id);
    if (error) return showToast(`Gagal menghapus: ${error.message}`, 'error');
    setJournals((prev) => prev.filter((j) => j.id !== id));
    showToast(`Jurnal ${code} telah dihapus.`);
  };

  // --- CRUD BUKU ---
  const handleSaveBook = async (e) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author) return;

    if (editingBookId) {
      const { error } = await supabase
        .from('books')
        .update(newBook)
        .eq('id', editingBookId);
      if (error) return showToast(`Gagal update buku: ${error.message}`, 'error');
      setBooks((prev) =>
        prev.map((b) => (b.id === editingBookId ? { ...b, ...newBook } : b))
      );
      showToast(`Buku "${newBook.title}" diperbarui!`);
      setEditingBookId(null);
    } else {
      const { data, error } = await supabase
        .from('books')
        .insert([newBook])
        .select()
        .single();
      if (error) return showToast(`Gagal tambah buku: ${error.message}`, 'error');
      setBooks((prev) => [data, ...prev]);
      showToast(`Buku "${newBook.title}" ditambahkan!`);
    }
    setNewBook({
      title: '',
      author: '',
      year: new Date().getFullYear().toString(),
      isbn: '',
      category: 'Science & Technology',
      price: '',
      synopsis: '',
    });
  };

  const handleDeleteBook = async (id, title) => {
    if (!window.confirm(`Yakin ingin menghapus buku "${title}"?`)) return;
    const { error } = await supabase.from('books').delete().eq('id', id);
    if (error) return showToast(`Gagal menghapus: ${error.message}`, 'error');
    setBooks((prev) => prev.filter((b) => b.id !== id));
    showToast(`Buku "${title}" telah dihapus.`);
  };

  const openWhatsApp = (message) => {
    const phone = '62885239081815';
window.open(`https://wa.me/6285239081815?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');  };

  // ==========================================================================
  // RENDER HELPERS FOR PAGES
  // ==========================================================================
  const renderHome = () => (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF3F9] overflow-hidden border-b border-slate-200">
        {/* Decorative Gold & Navy Curves */}
        <svg
          className="absolute top-0 left-0 w-full h-10 text-[#F4B400]/70 pointer-events-none"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,15 Q480,55 960,20 T1440,35" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF8E1] border border-[#F4B400]/40 text-[#0D2C54] text-xs font-bold tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#D99E00]" />
              PT Lontares Akademia Nusantara
            </span>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D2C54] leading-tight tracking-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              LONTARES
              <br />
              <span className="text-[#1A447A]">AKADEMIA NUSANTARA</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#F4B400] rounded-full mt-4 mb-5" />
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('journals')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5"
              >
                <BookOpen className="w-4 h-4 text-[#F4B400]" />
                {t.exploreJournals}
              </button>
              <button
                type="button"
                onClick={() => setActiveModal({ type: 'submit-article', item: selectedJournal })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                {t.submitManuscript}
              </button>
            </div>
          </div>

          {/* Right visual composition: Stylized Academic Book Stack */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#0D2C54]/10 via-[#F4B400]/20 to-transparent rounded-3xl blur-xl" />
              <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-[#0D2C54] uppercase tracking-wider">
                    Featured Publications
                  </span>
                  <span className="text-[11px] font-semibold text-[#D99E00]">2026 Edition</span>
                </div>
                <div className="flex items-center justify-center gap-3 py-2">
                  {journals.slice(0, 3).map((j, idx) => (
                    <div
                      key={j.id}
                      onClick={() => navigate('journal-detail', j.id)}
                      className={`cursor-pointer transition-transform duration-300 hover:-translate-y-2 ${
                        idx === 1 ? '-translate-y-2 scale-105 z-10' : 'opacity-95'
                      }`}
                    >
                      <JournalCover journal={j} />
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Peer-Reviewed & DOI Ready
                  </span>
                  <span className="font-semibold text-[#0D2C54]">Kupang, ID</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curved Accent Line */}
        <div className="relative h-5 bg-[#0D2C54]">
          <div className="absolute -top-1 left-0 right-0 h-1.5 bg-[#F4B400]" />
        </div>
      </section>

      {/* OUR JOURNALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-8 bg-[#F4B400] -skew-x-12 rounded-sm" />
            <div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#0D2C54] tracking-tight"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {t.ourJournals}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.ourJournalsSub}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('journals')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D2C54] hover:text-[#D99E00] transition-colors"
          >
            View All ({journals.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals.map((j) => (
            <div
              key={j.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-slate-200/80 p-5 flex gap-4 transition-all duration-200 hover:-translate-y-1"
            >
              <JournalCover journal={j} />
              <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <h3
                    className="text-lg font-extrabold text-[#0D2C54] leading-tight"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {j.code}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-3 leading-relaxed">
                    {j.title}
                  </p>
                  <div className="mt-3 text-[11px] text-slate-500 space-y-0.5">
                    <div>
                      e-ISSN: <span className="font-semibold text-slate-700">{j.eIssn}</span>
                    </div>
                    <div>
                      p-ISSN: <span className="font-semibold text-slate-700">{j.pIssn}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('journal-detail', j.id)}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white text-xs font-semibold transition-colors w-fit"
                >
                  {t.viewJournal}
                  <ChevronRight className="w-3.5 h-3.5 text-[#F4B400]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 4-COLUMN SERVICE STRIP */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { ...t.servicesStrip[0], icon: BookOpen, target: 'journals' },
            { ...t.servicesStrip[1], icon: Library, target: 'books' },
            { ...t.servicesStrip[2], icon: Layers, target: 'proceedings' },
            { ...t.servicesStrip[3], icon: Users, target: 'services' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.target)}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#F4B400] px-5 py-4 flex items-center gap-3.5 text-left transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-[#EEF3F9] text-[#0D2C54] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#0D2C54]">{item.title}</div>
                  <div className="text-xs text-slate-500">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-[#0D2C54] text-white py-12 border-y-4 border-[#F4B400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Active Journals', value: journals.length, suffix: '+' },
            { label: 'Published Articles', value: '120', suffix: '+' },
            { label: 'Academic Books', value: books.length, suffix: '+' },
            { label: 'Conferences & Events', value: proceedings.length + events.length, suffix: '' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div
                className="text-3xl sm:text-4xl font-extrabold text-[#F4B400]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {stat.value}
                {stat.suffix}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST NEWS & CALL FOR PAPERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2.5 h-8 bg-[#F4B400] -skew-x-12 rounded-sm" />
          <h2
            className="text-2xl sm:text-3xl font-extrabold text-[#0D2C54]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {t.latestNews}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_ITEMS.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg p-6 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#FFF8E1] text-[#0D2C54] text-[11px] font-bold">
                    {news.tag}
                  </span>
                  <span className="text-xs text-slate-400">{news.date}</span>
                </div>
                <h3
                  className="font-bold text-base text-[#0D2C54] leading-snug"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {news.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{news.excerpt}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  news.target === 'books'
                    ? navigate('publish-book')
                    : navigate('journal-detail', news.target)
                }
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D2C54] hover:text-[#D99E00]"
              >
                Read More <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-[#081D38] via-[#0D2C54] to-[#1A447A] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#F4B400]/10 -skew-x-12" />
          <div className="relative z-10 max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {t.ctaTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">{t.ctaSub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('publish-book')}
                className="px-6 py-3 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm transition-colors"
              >
                {t.publishBookBtn}
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                {t.contactUsBtn}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const renderJournals = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-3xl font-extrabold text-[#0D2C54]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Our Peer-Reviewed Journals
          </h1>
          <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2" />
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={journalQuery}
            onChange={(e) => setJournalQuery(e.target.value)}
            placeholder="Filter journals..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       {(filteredJournals || []).map((j) => (
          <div
            key={j.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 flex flex-col sm:flex-row gap-5"
          >
            <JournalCover journal={j} />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EEF3F9] text-[#0D2C54] text-[11px] font-bold mb-2">
                  {j.badge}
                </span>
                <h2
                  className="text-xl font-extrabold text-[#0D2C54]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {j.code}
                </h2>
                <p className="text-sm font-medium text-[#1A447A]">{j.title}</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{j.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('journal-detail', j.id)}
                  className="px-4 py-2 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white text-xs font-semibold"
                >
                  View Journal Details
                </button>
                <a
  href={j.ojsUrl || '#'}
  target="_blank"
  rel="noopener noreferrer"
  className="px-4 py-2 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-xs transition-colors inline-flex items-center justify-center"
>
  Submit Article
</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderJournalDetail = () => {
    const j = selectedJournal;
    const tabs = [
      { id: 'aims', label: 'Aims & Scope' },
      { id: 'board', label: 'Editorial Board' },
      { id: 'guidelines', label: 'Author Guidelines' },
      { id: 'ethics', label: 'Review & Ethics' },
      { id: 'apc', label: 'APC & Indexing' },
      { id: 'archives', label: 'Archives / Issues' },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          type="button"
          onClick={() => navigate('journals')}
          className="text-xs font-semibold text-[#1A447A] hover:underline mb-6 inline-flex items-center gap-1"
        >
          ← Back to All Journals
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start">
          <JournalCover journal={j} size="lg" />
          <div className="flex-1">
            <span className="px-3 py-1 rounded-full bg-[#FFF8E1] text-[#0D2C54] text-xs font-bold">
              {j.badge}
            </span>
            <h1
              className="text-3xl font-extrabold text-[#0D2C54] mt-3"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {j.code}
            </h1>
            <p className="text-lg font-medium text-[#1A447A]">{j.title}</p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{j.description}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
              <span>
                e-ISSN: <strong className="text-[#0D2C54]">{j.eIssn}</strong>
              </span>
              <span>
                p-ISSN: <strong className="text-[#0D2C54]">{j.pIssn}</strong>
              </span>
              <span>
                Frequency: <strong className="text-[#0D2C54]">{j.frequency}</strong>
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
  href={j.ojsUrl || '#'}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm transition-colors shadow-sm"
>
  <Send className="w-4 h-4" />
  Submit Article
</a>
              <button
                type="button"
                onClick={() => showToast(`Author template for ${j.code} downloaded.`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white font-semibold text-sm"
              >
                <Download className="w-4 h-4" />
                Download Template
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setJournalTab(tab.id)}
                className={`px-5 py-3.5 text-xs font-bold whitespace-nowrap border-b-2 transition-colors ${
                  journalTab === tab.id
                    ? 'border-[#F4B400] text-[#0D2C54] bg-white'
                    : 'border-transparent text-slate-500 hover:text-[#0D2C54]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="p-6 sm:p-8 text-sm text-slate-700 leading-relaxed">
            {journalTab === 'aims' && (
              <div>
                <h3 className="font-bold text-[#0D2C54] text-base mb-3">Focus & Scope</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(j.aimsScope || []).map((scope) => (
                    <li key={scope} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />
                      <span>{scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {journalTab === 'board' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(j.editorialBoard || []).map((member) => (
                  <div key={member.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-[#0D2C54]">{member.name}</div>
                    <div className="text-xs font-semibold text-[#D99E00] mt-0.5">{member.role}</div>
                    <div className="text-xs text-slate-500 mt-1">{member.affiliation}</div>
                  </div>
                ))}
              </div>
            )}
            {journalTab === 'guidelines' && (
              <div className="space-y-3">
                <p>
                  Manuscripts must be original, unpublished, and not under review elsewhere. Accepted languages are English and Indonesian (with English abstract).
                </p>
                <p>
                  Standard length is 4,000–7,000 words formatted using the official {j.code} MS Word template with APA 7th or IEEE referencing style.
                </p>
              </div>
            )}
            {journalTab === 'ethics' && (
              <div className="space-y-3">
                <p>
                  <strong>Peer Review Process:</strong> All submissions undergo initial editorial screening followed by <em>double-blind peer review</em> by at least two independent reviewers.
                </p>
                <p>
                  <strong>Publication Ethics:</strong> {j.code} adheres to COPE guidelines. Similarity check must be below 20%.
                </p>
              </div>
            )}
            {journalTab === 'apc' && (
              <div className="space-y-4">
                <div>
                  <span className="font-bold text-[#0D2C54]">Article Processing Charge (APC):</span>{' '}
                  {j.apc}
                </div>
                <div>
                  <div className="font-bold text-[#0D2C54] mb-2">Indexing & Abstracting:</div>
                  <div className="flex flex-wrap gap-2">
                    {(j.indexing || []).map((idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-[#EEF3F9] text-[#0D2C54] text-xs font-semibold"
                      >
                        {idx}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {journalTab === 'archives' && (
              <div className="space-y-3">
                {(j.issues || []).map((iss) => (
                  <div
                    key={iss.vol}
                    className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-[#0D2C54]">{iss.vol}</div>
                      <div className="text-xs text-slate-500">{iss.articles} published articles</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast(`Opened archive issue: ${iss.vol}`)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#0D2C54] text-white text-xs font-semibold"
                    >
                      View Issue
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderBooks = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-3xl font-extrabold text-[#0D2C54]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Academic Books Catalog
          </h1>
          <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2" />
        </div>
        <button
          type="button"
          onClick={() => navigate('publish-book')}
          className="px-5 py-2.5 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm w-fit"
        >
          + Publish Your Book
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={bookQuery}
            onChange={(e) => setBookQuery(e.target.value)}
            placeholder="Search title, author, or ISBN..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {bookCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setBookCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                bookCategory === cat
                  ? 'bg-[#0D2C54] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg p-5 flex gap-5 transition-all"
          >
            <div
              className={`w-28 h-40 shrink-0 rounded-xl bg-gradient-to-br ${book.accent} text-white p-3 flex flex-col justify-between shadow-md`}
            >
              <div className="text-[8px] font-bold text-[#F4B400] uppercase">Lontares Books</div>
              <div className="text-xs font-bold leading-snug line-clamp-4">{book.title}</div>
              <div className="text-[8px] text-white/80">{book.year}</div>
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#D99E00] uppercase">
                  {book.category}
                </span>
                <h2 className="font-bold text-base text-[#0D2C54] mt-0.5 leading-snug">
                  {book.title}
                </h2>
                <div className="text-xs text-slate-600 mt-1">{book.author}</div>
                <div className="text-[11px] text-slate-400 mt-1">
                  ISBN: {book.isbn} • {book.pages} pages
                </div>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2">{book.synopsis}</p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-extrabold text-[#0D2C54] text-sm">{book.price}</span>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(`Halo Lontares, saya ingin memesan/bertanya tentang buku "${book.title}" (ISBN: ${book.isbn}).`)
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Order via WA
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPublishBook = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        type="button"
        onClick={() => navigate('books')}
        className="text-xs font-semibold text-[#1A447A] hover:underline mb-4 inline-block"
      >
        ← Back to Book Catalog
      </button>
      <h1
        className="text-3xl font-extrabold text-[#0D2C54]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Publish Your Book
      </h1>
      <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2 mb-8" />

      {/* Workflow Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { step: '01', title: 'Submit Manuscript', desc: 'Send your draft textbook, monograph, or reference book.' },
          { step: '02', title: 'Editorial & Layout', desc: 'Proofreading, typesetting, and custom cover design.' },
          { step: '03', title: 'ISBN & Proofing', desc: 'National Library ISBN registration and final approval.' },
          { step: '04', title: 'Print & Distribution', desc: 'Digital catalog listing and print-on-demand copies.' },
        ].map((s) => (
          <div key={s.step} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <span className="text-2xl font-extrabold text-[#F4B400]">{s.step}</span>
            <h3 className="font-bold text-[#0D2C54] mt-2">{s.title}</h3>
            <p className="text-xs text-slate-600 mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Submission Form */}
      <form
  onSubmit={async (e) => {
    e.preventDefault();
    const form = e.target;
    const fullName = form.name.value;
    const email = form.email.value;
    const bookTitle = form.title.value;
    const synopsis = form.synopsis.value;
    const fileInput = form.manuscriptFile;
    const file = fileInput?.files?.[0];

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = 'Uploading & Submitting...';

    try {
      let fileUrl = '';

      // 1. Upload file naskah ke bucket 'manuscripts' jika ada
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('manuscripts')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from('manuscripts')
          .getPublicUrl(fileName);
        fileUrl = urlData.publicUrl;
      }

      // 2. Simpan data pengajuan ke tabel 'book_submissions'
      const { error: insertError } = await supabase
        .from('book_submissions')
        .insert([
          {
            full_name: fullName,
            email: email,
            book_title: bookTitle,
            synopsis: synopsis,
            file_url: fileUrl,
          },
        ]);

      if (insertError) throw insertError;

      alert('Terima kasih! Proposal buku dan naskah Anda berhasil dikirim.');
      form.reset();
    } catch (err) {
      alert('Gagal mengirim pengajuan: ' + err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    }
  }}
  className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 max-w-2xl"
>
  <h2 className="text-xl font-bold text-[#0D2C54] mb-4">Manuscript Submission Form</h2>
  <div className="space-y-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <input
        name="name"
        required
        placeholder="Full Name & Academic Title"
        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email Address"
        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
      />
    </div>
    <input
      name="title"
      required
      placeholder="Proposed Book Title"
      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
    />
    <textarea
      name="synopsis"
      rows={4}
      required
      placeholder="Short synopsis, target audience, and estimated page count..."
      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
    />
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">
        Upload Naskah (.pdf / .doc / .docx)
      </label>
      <input
        name="manuscriptFile"
        type="file"
        accept=".pdf,.doc,.docx"
        required
        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0D2C54] file:text-white hover:file:bg-[#1A447A]"
      />
    </div>
    <button
      type="submit"
      className="px-6 py-3 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white font-semibold text-sm transition disabled:opacity-50"
    >
      Submit Book Proposal
    </button>
  </div>
</form>
    </div>
  );

  const renderProceedings = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        className="text-3xl font-extrabold text-[#0D2C54]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Conference Proceedings
      </h1>
      <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2 mb-8" />

      <div className="space-y-4">
        {proceedings.map((proc) => (
          <div
            key={proc.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <span className="text-xs font-bold text-[#D99E00] uppercase">{proc.conference}</span>
              <h2 className="text-lg font-bold text-[#0D2C54] mt-1">{proc.title}</h2>
              <div className="text-xs text-slate-500 mt-1">
                ISBN/ISSN: {proc.isbn} • Year: {proc.year} • {proc.articles} Papers
              </div>
            </div>
            <button
              type="button"
              onClick={() => showToast(`Downloading PDF for ${proc.conference}...`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white text-xs font-semibold shrink-0"
            >
              <Download className="w-4 h-4 text-[#F4B400]" />
              Download PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-3xl font-extrabold text-[#0D2C54]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Events & Workshops
          </h1>
          <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2" />
        </div>
        <div className="flex gap-2">
          {['All', 'Upcoming', 'Past'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setEventFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                eventFilter === f
                  ? 'bg-[#0D2C54] text-white'
                  : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredEvents.map((ev) => (
          <div
            key={ev.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3F9] text-[#0D2C54] text-[11px] font-bold">
                  {ev.type}
                </span>
                <span
                  className={`text-[11px] font-bold ${
                    ev.status === 'Upcoming' ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  {ev.status}
                </span>
              </div>
              <h2 className="font-bold text-base text-[#0D2C54] leading-snug">{ev.title}</h2>
              <div className="mt-3 space-y-1 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-[#F4B400]" />
                  {ev.date} • {ev.time}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F4B400]" />
                  {ev.location}
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600 leading-relaxed">{ev.description}</p>
            </div>
            {ev.status === 'Upcoming' && (
              <button
                type="button"
                onClick={() => setActiveModal({ type: 'event-reg', item: ev })}
                className="mt-5 w-full py-2.5 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-xs"
              >
                Register Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        className="text-3xl font-extrabold text-[#0D2C54]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Scholarly Services
      </h1>
      <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2 mb-8" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SCHOLARLY_SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg p-5 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EEF3F9] text-[#0D2C54] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-base text-[#0D2C54]">{svc.title}</h2>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1A447A]">{svc.price}</span>
                <button
                  type="button"
                  onClick={() => setActiveModal({ type: 'service-req', item: svc })}
                  className="px-3 py-1.5 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white text-[11px] font-semibold"
                >
                  Request
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div>
        <h1
          className="text-3xl font-extrabold text-[#0D2C54]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          About Lontares Akademia Nusantara
        </h1>
        <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2 mb-4" />
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          PT Lontares Akademia Nusantara is an independent academic publisher based in Kupang, East Nusa Tenggara, Indonesia. We empower lecturers, researchers, graduate students, and conference organizers to disseminate impactful knowledge globally through peer-reviewed journals, scholarly books, proceedings, and professional editorial services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#0D2C54] mb-2">Vision</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            To become a trusted, innovative, and internationally recognized academic publishing house bridging Indonesian scholarship with the global research community.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#0D2C54] mb-2">Mission</h2>
          <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-5">
            <li>Manage high-integrity peer-reviewed open-access journals.</li>
            <li>Publish quality academic textbooks, monographs, and proceedings.</li>
            <li>Provide ethical, responsive scholarly communication services.</li>
          </ul>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl">
        <h2
          className="text-2xl font-extrabold text-[#0D2C54] mb-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                className="w-full px-5 py-4 text-left font-semibold text-sm text-[#0D2C54] flex items-center justify-between gap-4"
              >
                {faq.q}
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    openFaqIdx === idx ? 'rotate-180 text-[#F4B400]' : ''
                  }`}
                />
              </button>
              {openFaqIdx === idx && (
                <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        className="text-3xl font-extrabold text-[#0D2C54]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Contact Us
      </h1>
      <div className="w-16 h-1 bg-[#F4B400] rounded-full mt-2 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            addToInbox('Contact', fd.get('name'), fd.get('email'), fd.get('subject'));
            e.currentTarget.reset();
            showToast('Message sent! Saved to Admin Inbox.');
          }}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-4"
        >
          <h2 className="text-xl font-bold text-[#0D2C54]">Send a Message</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="name" required placeholder="Your Name" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
            <input name="email" type="email" required placeholder="Email Address" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
          </div>
          <input name="subject" required placeholder="Subject" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
          <textarea name="message" rows={5} required placeholder="How can we help you?" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white font-semibold text-sm"
          >
            Send Message
          </button>
        </form>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 text-sm text-slate-600">
            <h3 className="font-bold text-[#0D2C54] text-base">Editorial Office</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
              <span>Kupang, East Nusa Tenggara, Indonesia</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#F4B400] shrink-0" />
              <span>editorial@lontaresakademia.com</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#F4B400] shrink-0" />
              <span>+62 852-3908-1815</span>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 shadow-sm">
            <iframe
              title="Kupang Location Map"
              src="https://www.google.com/maps?q=Kupang,East+Nusa+Tenggara,Indonesia&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );

 const renderAdmin = () => {
    // 1. Jika belum login, tampilkan Form Login Administrator
    if (!session) {
      return (
        <div className="max-w-md mx-auto px-4 py-20">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#0D2C54] text-[#F4B400] flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h1
                className="text-2xl font-extrabold text-[#0D2C54]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Admin Login
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Masuk dengan akun administrator Lontares untuk mengelola data.
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Administrator
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="loukmichael05@gmail.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Masukkan password admin"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2C54]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white font-bold text-sm transition-colors disabled:opacity-60"
              >
                {authLoading ? 'Memverifikasi...' : 'Masuk ke Panel Admin'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    // 2. Jika sudah login, tampilkan Lontares Management Panel lengkap
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase">
              Logged in as {session.user.email}
            </span>
            <h1
              className="text-3xl font-extrabold text-[#0D2C54]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Lontares Management Panel
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'journals', label: 'Journals' },
              { id: 'books', label: 'Books' },
              { id: 'inbox', label: `Inbox (${inbox.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAdminTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                  adminTab === tab.id
                    ? 'bg-[#0D2C54] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleAdminLogout}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
            >
              Logout
            </button>
          </div>
        </div>

        {/* TAB: DASHBOARD */}
        {adminTab === 'dashboard' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Active Journals</div>
              <div className="text-3xl font-extrabold text-[#0D2C54] mt-2">{journals.length}</div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Published Books</div>
              <div className="text-3xl font-extrabold text-[#0D2C54] mt-2">{books.length}</div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Inbox Messages</div>
              <div className="text-3xl font-extrabold text-[#0D2C54] mt-2">{inbox.length}</div>
            </div>
          </div>
        )}

        {/* TAB: JOURNALS (Tambah, Edit, Hapus) */}
        {adminTab === 'journals' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveJournal}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-[#0D2C54]">
                  {editingJournalId ? 'Edit Journal' : 'Add New Journal'}
                </h2>
                {editingJournalId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingJournalId(null);
                      setNewJournal({ code: '', title: '', badge: '', description: '', apc: 'IDR 600.000' });
                    }}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Batal
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder="Journal Short Code (e.g. NUSANTARA)"
                value={newJournal.code}
                onChange={(e) => setNewJournal({ ...newJournal, code: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Full Journal Title"
                value={newJournal.title}
                onChange={(e) => setNewJournal({ ...newJournal, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Field / Category"
                value={newJournal.badge}
                onChange={(e) => setNewJournal({ ...newJournal, badge: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Short description..."
                value={newJournal.description}
                onChange={(e) => setNewJournal({ ...newJournal, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm"
              >
                {editingJournalId ? 'Simpan Perubahan Jurnal' : '+ Create Journal'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="font-bold text-lg text-[#0D2C54] mb-4">
                Active Journals ({journals.length})
              </h2>
              <div className="space-y-3">
                {journals.map((j) => (
                  <div
                    key={j.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#0D2C54] text-sm">{j.code}</div>
                      <div className="text-xs text-slate-500 truncate">{j.title}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => navigate('journal-detail', j.id)}
                        className="text-xs font-semibold text-blue-600 hover:underline px-2 py-1"
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingJournalId(j.id);
                          setNewJournal({
                            code: j.code || '',
                            title: j.title || '',
                            badge: j.badge || '',
                            description: j.description || '',
                            apc: j.apc || 'IDR 600.000',
                          });
                        }}
                        className="text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteJournal(j.id, j.code)}
                        className="text-xs font-bold text-red-700 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: BOOKS (Tambah, Edit, Hapus) */}
        {adminTab === 'books' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveBook}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-[#0D2C54]">
                  {editingBookId ? 'Edit Book' : 'Add New Book'}
                </h2>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBookId(null);
                      setNewBook({
                        title: '',
                        author: '',
                        year: new Date().getFullYear().toString(),
                        isbn: '',
                        category: 'Science & Technology',
                        price: '',
                        synopsis: '',
                      });
                    }}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Batal
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder="Book Title"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Author(s)"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Year (e.g. 2026)"
                  value={newBook.year}
                  onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  placeholder="ISBN"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Price (e.g. Rp 120.000)"
                value={newBook.price}
                onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Synopsis..."
                value={newBook.synopsis}
                onChange={(e) => setNewBook({ ...newBook, synopsis: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#F4B400] hover:bg-[#D99E00] text-[#0D2C54] font-bold text-sm"
              >
                {editingBookId ? 'Simpan Perubahan Buku' : '+ Add Book'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="font-bold text-lg text-[#0D2C54] mb-4">
                Published Books ({books.length})
              </h2>
              <div className="space-y-3">
                {books.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#0D2C54] text-sm">{b.title}</div>
                      <div className="text-xs text-slate-500">
                        {b.author} {b.year ? `• ${b.year}` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBookId(b.id);
                          setNewBook({
                            title: b.title || '',
                            author: b.author || '',
                            year: b.year || '',
                            isbn: b.isbn || '',
                            category: b.category || 'Science & Technology',
                            price: b.price || '',
                            synopsis: b.synopsis || '',
                          });
                        }}
                        className="text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(b.id, b.title)}
                        className="text-xs font-bold text-red-700 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: INBOX */}
        {adminTab === 'inbox' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-[#0D2C54]">Submissions & Messages</h2>
              <button
                type="button"
                onClick={exportInboxCSV}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D2C54] text-white text-xs font-bold"
              >
                <DownloadCloud className="w-4 h-4" /> Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-2 pr-4">Sender</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Subject</th>
                    <th className="py-2 pr-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inbox.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-4 font-medium text-[#0D2C54]">{item.sender}</td>
                      <td className="py-3 pr-4 text-xs">{item.type}</td>
                      <td className="py-3 pr-4 text-slate-600">{item.subject}</td>
                      <td className="py-3 pr-4">
                        <button
                          type="button"
                          onClick={() => toggleInboxStatus(item.id)}
                          className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                        >
                          {item.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // RENDER APP SHELL
  // ==========================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* TOP BAR */}
      <div className="bg-[#081D38] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 font-medium">
            <button type="button" onClick={() => navigate('journals')} className="hover:text-[#F4B400] transition-colors">
              {t.topPublishing}
            </button>
            <span className="text-white/30">|</span>
            <button type="button" onClick={() => navigate('proceedings')} className="hover:text-[#F4B400] transition-colors">
              {t.topResearch}
            </button>
            <span className="text-white/30">|</span>
            <button type="button" onClick={() => navigate('services')} className="hover:text-[#F4B400] transition-colors">
              {t.topServices}
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F4B400]" />
              Kupang, Indonesia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5 text-[#F4B400]" />
              {formattedDate} | {formattedTime}
            </span>
          </div>
        </div>
      </div>

      {/* STICKY HEADER & NAVBAR */}
      <header className="sticky top-0 z-40 shadow-md">
        {/* White Banner with diagonal navy/gold shape */}
        <div className="bg-white relative overflow-hidden">
          <div
            className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/3 bg-[#0D2C54]"
            style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)' }}
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute right-[24%] top-0 bottom-0 w-2 bg-[#F4B400] -skew-x-[22deg]"
            aria-hidden="true"
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between relative z-10">
            <BrandLogo onClick={() => navigate('home')} />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
                className="px-2.5 py-1.5 rounded-lg bg-[#0D2C54] lg:bg-white/15 border border-[#0D2C54]/20 lg:border-white/30 text-white text-xs font-bold hover:bg-[#F4B400] hover:text-[#0D2C54] transition-colors"
                title="Toggle Language"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-[#0D2C54] lg:hidden hover:bg-slate-100"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg bg-[#0D2C54] text-white lg:hidden"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navy Bar */}
        <nav className="bg-[#0D2C54] hidden lg:block border-t border-[#F4B400]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-1 pt-1">
              {[
                { id: 'home', label: t.home, icon: Home },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-md text-xs font-semibold uppercase tracking-wide transition-colors ${
                      page === item.id
                        ? 'bg-[#F4B400] text-[#0D2C54]'
                        : 'text-white hover:bg-[#1A447A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}

              {/* Journals Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('journals')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => navigate('journals')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-md text-xs font-semibold uppercase tracking-wide transition-colors ${
                    page === 'journals' || page === 'journal-detail'
                      ? 'bg-[#F4B400] text-[#0D2C54]'
                      : 'text-white hover:bg-[#1A447A]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {t.journals}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openDropdown === 'journals' && (
                  <div className="absolute left-0 top-full w-64 bg-white rounded-b-lg rounded-tr-lg shadow-xl border border-slate-200 py-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => navigate('journals')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-[#0D2C54] hover:bg-[#EEF3F9]"
                    >
                      All Journals ({journals.length})
                    </button>
                    {journals.map((j) => (
                      <button
                        key={j.id}
                        type="button"
                        onClick={() => navigate('journal-detail', j.id)}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-[#EEF3F9]"
                      >
                        <strong>{j.code}</strong> — {j.badge}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Books Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('books')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => navigate('books')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-md text-xs font-semibold uppercase tracking-wide transition-colors ${
                    page === 'books' || page === 'publish-book'
                      ? 'bg-[#F4B400] text-[#0D2C54]'
                      : 'text-white hover:bg-[#1A447A]'
                  }`}
                >
                  <Library className="w-3.5 h-3.5" />
                  {t.books}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openDropdown === 'books' && (
                  <div className="absolute left-0 top-full w-48 bg-white rounded-b-lg rounded-tr-lg shadow-xl border border-slate-200 py-1.5 z-50">
                    <button type="button" onClick={() => navigate('books')} className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-[#EEF3F9]">
                      Book Catalog
                    </button>
                    <button type="button" onClick={() => navigate('publish-book')} className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-[#EEF3F9]">
                      Publish Your Book
                    </button>
                  </div>
                )}
              </div>

              {[
                { id: 'proceedings', label: t.proceedings, icon: Layers },
                { id: 'events', label: t.events, icon: CalendarDays },
                { id: 'about', label: t.about, icon: Info },
                { id: 'contact', label: t.contact, icon: Mail },
                { id: 'admin', label: t.admin, icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-md text-xs font-semibold uppercase tracking-wide transition-colors ${
                      page === item.id
                        ? 'bg-[#F4B400] text-[#0D2C54]'
                        : 'text-white hover:bg-[#1A447A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white hover:text-[#F4B400] transition-colors"
              aria-label="Global Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0D2C54] text-white px-4 py-4 space-y-2 border-t border-white/10">
            {[
              ['home', t.home],
              ['journals', t.journals],
              ['books', t.books],
              ['publish-book', 'Publish Your Book'],
              ['proceedings', t.proceedings],
              ['events', t.events],
              ['services', 'Scholarly Services'],
              ['about', t.about],
              ['contact', t.contact],
              ['admin', 'Admin Panel'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`block w-full text-left py-2 px-2 rounded text-sm font-semibold ${
                  page === id ? 'bg-[#F4B400] text-[#0D2C54]' : 'hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {page === 'home' && renderHome()}
        {page === 'journals' && renderJournals()}
        {page === 'journal-detail' && renderJournalDetail()}
        {page === 'books' && renderBooks()}
        {page === 'publish-book' && renderPublishBook()}
        {page === 'proceedings' && renderProceedings()}
        {page === 'events' && renderEvents()}
        {page === 'services' && renderServices()}
        {page === 'about' && renderAbout()}
        {page === 'contact' && renderContact()}
        {page === 'admin' && renderAdmin()}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#081D38] text-slate-200 border-t-4 border-[#F4B400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <BrandLogo dark onClick={() => navigate('home')} />
            <p className="mt-4 text-xs text-slate-300 leading-relaxed">{t.footerAbout}</p>
          </div>
          <div>
            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Publications</h3>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => navigate('journals')} className="hover:text-[#F4B400]">Peer-Reviewed Journals</button></li>
              {journals.slice(0, 3).map((j) => (
                <li key={j.id}><button type="button" onClick={() => navigate('journal-detail', j.id)} className="hover:text-[#F4B400]">{j.code}</button></li>
              ))}
              <li><button type="button" onClick={() => navigate('books')} className="hover:text-[#F4B400]">Academic Books</button></li>
              <li><button type="button" onClick={() => navigate('proceedings')} className="hover:text-[#F4B400]">Conference Proceedings</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Information</h3>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => navigate('about')} className="hover:text-[#F4B400]">About Us</button></li>
              <li><button type="button" onClick={() => navigate('services')} className="hover:text-[#F4B400]">Scholarly Services</button></li>
              <li><button type="button" onClick={() => navigate('publish-book')} className="hover:text-[#F4B400]">Publish Your Book</button></li>
              <li><button type="button" onClick={() => navigate('events')} className="hover:text-[#F4B400]">Events & Workshops</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Contact Office</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#F4B400] shrink-0" /><span>Kupang, East Nusa Tenggara, Indonesia</span></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#F4B400] shrink-0" /><span>editorial@lontaresakademia.com</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#F4B400] shrink-0" /><span>+62 852-3908-1815</span></li>
            </ul>
          </div>
        </div>
        <div className="bg-[#0D2C54] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
            <span>© {now.getFullYear()} PT Lontares Akademia Nusantara. All rights reserved.</span>
            <span className="text-[#F4B400] font-medium">Academic Publishing and Scholarly Communication</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button
        type="button"
        onClick={() => openWhatsApp('Halo Lontares Akademia Nusantara, saya ingin berkonsultasi mengenai penerbitan akademik.')}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
      </button>

      {/* GLOBAL SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-16 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#0D2C54]" />
              <input
                autoFocus
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search journals, books, events, or news..."
                className="flex-1 text-sm focus:outline-none"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto space-y-4 text-sm">
              {!globalQuery.trim() ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  Type a keyword (e.g. PHYSORA, THEONIKA, Fisika, Workshop)...
                </p>
              ) : (
                <>
                  {searchResults.journals.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate('journal-detail', j.id);
                      }}
                      className="block w-full text-left p-2.5 rounded-lg hover:bg-[#EEF3F9]"
                    >
                      <span className="text-[10px] font-bold text-[#D99E00] uppercase">Journal</span>
                      <div className="font-bold text-[#0D2C54]">{j.code} — {j.title}</div>
                    </button>
                  ))}
                  {searchResults.books.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate('books');
                      }}
                      className="block w-full text-left p-2.5 rounded-lg hover:bg-[#EEF3F9]"
                    >
                      <span className="text-[10px] font-bold text-[#1A447A] uppercase">Book</span>
                      <div className="font-bold text-[#0D2C54]">{b.title}</div>
                    </button>
                  ))}
                  {searchResults.events.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate('events');
                      }}
                      className="block w-full text-left p-2.5 rounded-lg hover:bg-[#EEF3F9]"
                    >
                      <span className="text-[10px] font-bold text-emerald-600 uppercase">Event</span>
                      <div className="font-bold text-[#0D2C54]">{e.title}</div>
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ACTION MODAL (Submit Article / Event Reg / Service Request) */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-[#0D2C54]">
                {activeModal.type === 'submit-article' && `Submit Article — ${activeModal.item?.code || 'Journal'}`}
                {activeModal.type === 'event-reg' && `Event Registration`}
                {activeModal.type === 'service-req' && `Request: ${activeModal.item?.title}`}
              </h3>
              <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const label =
                  activeModal.type === 'submit-article'
                    ? 'Manuscript'
                    : activeModal.type === 'event-reg'
                    ? 'Event Reg'
                    : 'Service';
                addToInbox(
                  label,
                  fd.get('name'),
                  fd.get('email'),
                  `${activeModal.item?.code || activeModal.item?.title}: ${fd.get('detail')}`
                );
                setActiveModal(null);
                showToast(`${label} submitted successfully! Added to Admin Inbox.`);
              }}
              className="space-y-3"
            >
              <input name="name" required placeholder="Full Name & Affiliation" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" />
              <input name="email" type="email" required placeholder="Email Address" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" />
              <input
                name="detail"
                required
                placeholder={
                  activeModal.type === 'submit-article'
                    ? 'Manuscript Title'
                    : activeModal.type === 'event-reg'
                    ? 'Phone / WhatsApp Number'
                    : 'Short description of your request'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0D2C54] hover:bg-[#1A447A] text-white text-xs font-bold"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0D2C54] text-white px-5 py-3 rounded-xl shadow-xl border border-[#F4B400]/60 flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#F4B400]" />
          {toast.message}
        </div>
      )}
    </div>
  );
}