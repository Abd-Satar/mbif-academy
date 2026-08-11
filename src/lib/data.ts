import type {
  Course,
  Faq,
  Feature,
  GalleryItem,
  HeroSlide,
  Stat,
  Step,
  Testimonial,
} from "./types";

/* --------------------------------------------------------------------------
   PLACEHOLDER CONTENT
   Every fact below (courses, statistics, contact details) is invented and must
   be replaced with the Foundation's real information before this site goes
   live. The Foundation teaches strictly online — there is no physical site, so
   no address or venue should ever be added here. See README.md.
   -------------------------------------------------------------------------- */

export const siteConfig = {
  name: "Maj'mahul Bahrain International Foundation",
  shortName: "MBIF",
  motto: "Knowledge & prayer",
  founder: "El ustaz El Khaliphat Musa Ballo Abolayo",
  /** The founder's epithet, shown alongside the name. */
  founderEpithet: "Damiru Zaat",
  tagline: "Knowledge & prayer",
  description:
    "An online academy teaching the Qur'an and the classical Arabic disciplines — syntax, morphology, rhetoric and prosody — live to students worldwide.",
  url: "https://www.mbif.edu",
  /** The Foundation runs a single inbox and number — every enquiry, whether
      admissions, support, safeguarding or teaching, arrives at the same place. */
  email: "Buferlostricker4show@yahoo.com",
  phone: "+20 111 992 6221",
  officeHours: "Sunday – Thursday, 09:00 – 18:00 GMT",
} as const;

/**
 * ── CHANGING THE FOUNDER'S PHOTO ────────────────────────────────────────────
 * 1. Put the image in the `public/` folder at the project root.
 * 2. Set `src` to its path, leading slash included, and `width`/`height` to the
 *    file's real pixel size. Any shape works — the frame follows the image.
 * Setting `src` to "" restores the typographic placeholder.
 */
export const founderPhoto: { src: string; width: number; height: number } = {
  src: "/founder.jpg",
  // Real pixel dimensions. The frame is sized from these, so the whole
  // photograph shows with nothing cropped — update them if you swap the image.
  width: 831,
  height: 1600,
};

/**
 * Only accounts the Foundation actually holds are listed — an icon linking to
 * `#` is worse than no icon. `handle` is what a visitor is told they are going
 * to; `href` is where the icon sends them.
 */
export const socialLinks = [
  {
    platform: "WhatsApp",
    handle: siteConfig.phone,
    // wa.me is WhatsApp's own click-to-chat form and needs the number bare:
    // no plus, no spaces.
    href: `https://wa.me/${siteConfig.phone.replace(/[^\d]/g, "")}`,
  },
  {
    platform: "Facebook",
    handle: "Ballo Musa",
    href: "https://www.facebook.com/share/1ELfpsesNo/",
  },
  {
    platform: "TikTok",
    handle: "@majmahulbahrainfoundati0",
    href: "https://www.tiktok.com/@majmahulbahrainfoundati0",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Knowledge & prayer",
    arabic: "مَرَجَ ٱلْبَحْرَيْنِ يَلْتَقِيَانِ",
    arabicMeaning: "He has set the two seas flowing, meeting together",
    titleStart: "Knowledge and",
    titleAccent: "prayer",
    titleEnd: "— taught together.",
    description:
      "An online academy for students of every age. Study the Qur'an and the classical Arabic disciplines in small live classes that fit around school, work and family.",
  },
  {
    eyebrow: "Qur'an",
    arabic: "وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا",
    arabicMeaning: "And recite the Qur'an with measured recitation",
    titleStart: "Recite with a teacher who",
    titleAccent: "knows your voice",
    titleEnd: "",
    description:
      "One-to-one and small-group recitation, memorisation and revision. Every student is heard individually each week, with a plan matched to their pace.",
  },
  {
    eyebrow: "Syntax & morphology",
    arabic: "إِنَّا جَعَلْنَٰهُ قُرْءَٰنًا عَرَبِيًّا",
    arabicMeaning: "Indeed, We have made it an Arabic Qur'an",
    titleStart: "Read the tradition in",
    titleAccent: "its own language",
    titleEnd: "",
    description:
      "Naḥw and ṣarf taught from the established texts, in graded stages, until an unfamiliar passage can be parsed and analysed unaided.",
  },
  {
    eyebrow: "Rhetoric & prosody",
    arabic: "وَقُل رَّبِّ زِدْنِى عِلْمًا",
    arabicMeaning: "And say: My Lord, increase me in knowledge",
    titleStart: "Then study why it is",
    titleAccent: "worded as it is",
    titleEnd: "",
    description:
      "Balāghah and ʿarūḍ for advanced students: eloquence, figurative expression and the metres of the classical dīwāns.",
  },
];

/* Academy life is represented with typographic cards rather than photography —
   replace these with real images once the Foundation supplies them. Every item
   describes something that happens online. */
export const galleryItems: GalleryItem[] = [
  {
    title: "Live halaqah",
    caption: "Small evening circles, capped at eight students.",
    category: "Classrooms",
    icon: "video",
    tone: "brand",
  },
  {
    title: "Qur'an assembly",
    caption: "Termly gathering where students recite what they have secured.",
    category: "Milestones",
    icon: "book",
    tone: "deep",
  },
  {
    title: "Syntax intensive",
    caption: "Five days of parsing practice on unfamiliar classical passages.",
    category: "Programmes",
    icon: "pen",
    tone: "gold",
  },
  {
    title: "Ijazah ceremony",
    caption: "Chains of transmission awarded to completing students.",
    category: "Milestones",
    icon: "graduation",
    tone: "crimson",
  },
  {
    title: "Morning prayer & dars",
    caption: "The day opens with prayer, then the first lesson of the morning.",
    category: "Daily rhythm",
    icon: "heart",
    tone: "brand",
  },
  {
    title: "Parent briefing call",
    caption: "An online walkthrough of the plan and the texts being studied.",
    category: "Community",
    icon: "users",
    tone: "deep",
  },
  {
    title: "Prosody circle",
    caption: "Monthly scansion clinic on the metres of the classical dīwāns.",
    category: "Programmes",
    icon: "star",
    tone: "gold",
  },
  {
    title: "Global student meet-up",
    caption: "Students from eight countries in one online majlis.",
    category: "Community",
    icon: "globe",
    tone: "crimson",
  },
];

export const courses: Course[] = [
  {
    slug: "quran",
    title: "Qur'an",
    category: "quran",
    level: "All levels",
    ageRange: "All ages",
    summary:
      "Recitation, memorisation and revision under supervision — each student is heard individually and corrected every week.",
    schedule: "5 days a week",
    duration: "Rolling intake",
    classSize: "One-to-one",
    featured: true,
  },
  {
    slug: "syntax",
    title: "Syntax (Naḥw)",
    category: "syntax",
    level: "All levels",
    ageRange: "Ages 11+",
    summary:
      "The grammar of the sentence: how words govern one another, and how case endings carry meaning. Taught from the established texts.",
    schedule: "2 evenings a week",
    duration: "12 weeks",
    classSize: "Max 8 students",
    featured: true,
  },
  {
    slug: "morphology",
    title: "Morphology (Ṣarf)",
    category: "morphology",
    level: "All levels",
    ageRange: "Ages 11+",
    summary:
      "How words are built and derived — patterns, roots and verb forms — until an unfamiliar word can be analysed on sight.",
    schedule: "2 evenings a week",
    duration: "12 weeks",
    classSize: "Max 8 students",
    featured: true,
  },
  {
    slug: "rhetoric",
    title: "Rhetoric (Balāghah)",
    category: "rhetoric",
    level: "Advanced",
    ageRange: "Ages 14+",
    summary:
      "Eloquence and figurative expression across maʿānī, bayān and badīʿ — the study of why a passage is worded as it is.",
    schedule: "1 evening a week",
    duration: "20 weeks",
    classSize: "Max 12 students",
    featured: false,
  },
  {
    slug: "prosody",
    title: "Prosody (ʿArūḍ)",
    category: "prosody",
    level: "Advanced",
    ageRange: "Ages 14+",
    summary:
      "The metres of classical poetry: scansion, the sixteen circles and the faults of metre, with practice on the classical dīwāns.",
    schedule: "1 evening a week",
    duration: "16 weeks",
    classSize: "Max 12 students",
    featured: false,
  },
];

export const features: Feature[] = [
  {
    title: "Certified, structured curriculum",
    description:
      "Every programme runs to a published syllabus with clear levels, termly assessment and a certificate on completion — not ad-hoc lessons.",
    icon: "book",
  },
  {
    title: "Classes capped at eight",
    description:
      "Group sessions never exceed eight students, so every learner recites, asks questions and receives correction in each lesson.",
    icon: "users",
  },
  {
    title: "Timetables that fit your life",
    description:
      "Morning, evening and weekend slots across multiple time zones. Reschedule a session up to 12 hours before it starts.",
    icon: "clock",
  },
  {
    title: "Taught from the established texts",
    description:
      "Each discipline is read through its recognised primary text rather than summaries, with commentary supplied in class.",
    icon: "star",
  },
  {
    title: "Progress you can see",
    description:
      "Parents and adult learners receive a monthly report: attendance, pages memorised, assessment marks and next-term targets.",
    icon: "chart",
  },
  {
    title: "Safeguarding as standard",
    description:
      "All staff are background-checked, sessions are recorded on request, and every child class follows our published safeguarding policy.",
    icon: "shield",
  },
];

export const stats: Stat[] = [
  { value: 100, suffix: "+", label: "Students taught since 2016" },
  { value: 8, suffix: "", label: "Countries represented" },
  { value: 96, suffix: "%", label: "Students who re-enrol each term" },
  { value: 5, suffix: "", label: "Disciplines taught" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "My son completed the Qur'an with MBIF over four years while attending school full time. The teaching was patient, consistent and genuinely invested in him.",
    name: "Maryam H.",
    role: "Parent · Manchester, UK",
    initials: "MH",
    rating: 5,
  },
  {
    quote:
      "I started Arabic at forty-three thinking I had left it far too late. Two years on I read classical texts with a dictionary and little else. The structure made the difference.",
    name: "Omar D.",
    role: "Adult learner · Toronto, Canada",
    initials: "OD",
    rating: 5,
  },
  {
    quote:
      "The monthly reports are what won me over. I always know exactly where my daughter is, what she is struggling with and what comes next.",
    name: "Aisha B.",
    role: "Parent · Lagos, Nigeria",
    initials: "AB",
    rating: 5,
  },
  {
    quote:
      "Small classes make all the difference online. My daughter recites every single lesson — she cannot hide at the back the way she did at weekend school.",
    name: "Yusuf K.",
    role: "Parent · Birmingham, UK",
    initials: "YK",
    rating: 5,
  },
  {
    quote:
      "I was nervous about studying naḥw online, but the teacher takes questions seriously and never rushes. It feels like a real classroom.",
    name: "Khadijah S.",
    role: "Adult learner · Dubai, UAE",
    initials: "KS",
    rating: 5,
  },
];

export const steps: Step[] = [
  {
    title: "Apply online",
    description:
      "Complete the short application form telling us the student's age, goals and availability.",
  },
  {
    title: "Free assessment",
    description:
      "A teacher meets you for a 20-minute video call to assess level and recommend a class.",
  },
  {
    title: "Choose your timetable",
    description:
      "Pick the slots that suit your time zone. We confirm your teacher and send joining details.",
  },
  {
    title: "Begin learning",
    description:
      "Start your first lesson, with a two-week satisfaction guarantee on every new enrolment.",
  },
];

export const homeFaqs: Faq[] = [
  {
    question: "Do I need any prior knowledge to start?",
    answer:
      "No. Most of our programmes have a genuine beginner level that starts from the Arabic alphabet. Your free assessment call places you at the right point, whether that is day one or halfway through the pathway.",
  },
  {
    question: "What equipment do I need for online classes?",
    answer:
      "A laptop, tablet or phone with a camera, a stable internet connection and headphones. Classes run in the browser — there is nothing to install. We send a short setup guide before your first lesson.",
  },
  {
    question: "Are classes available for sisters with female teachers?",
    answer:
      "Yes. Female students may request female teachers for any programme, and we run separate sisters' group classes across every discipline the Foundation teaches.",
  },
  {
    question: "Can I change my timetable mid-term?",
    answer:
      "Yes, subject to availability. One-to-one sessions can be rescheduled up to 12 hours in advance through the student portal. Group class changes are handled by the admissions office and usually take two working days.",
  },
];

export const admissionsFaqs: Faq[] = [
  {
    question: "What if the class isn't right for us?",
    answer:
      "Tell us within the first two weeks and we will move the student to a different class or level until the fit is right. We would rather place a student well than keep them in a class that is not working.",
  },
  {
    question: "Can I enrol mid-term?",
    answer:
      "One-to-one programmes accept students at any point in the year. Group classes generally start together, but where a place remains and the student's level fits, we will admit up to week three.",
  },
  {
    question: "Do you take adult beginners?",
    answer:
      "Regularly, and they do well. Roughly a third of our students are adults, many starting the Qur'an or syntax from the beginning. We run separate adult beginner groups so nobody is placed with children.",
  },
];

export const contactFaqs: Faq[] = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Within two working days for general enquiries, and the same day for anything urgent or safeguarding-related — mark it clearly in the subject line. The office is closed on Fridays.",
  },
  {
    question: "I need to cancel a lesson today — what do I do?",
    answer:
      "Message your teacher directly through the student portal. Sessions cancelled more than 12 hours in advance are rescheduled at no charge; later cancellations count as taken.",
  },
  {
    question: "Can I speak to a teacher before enrolling?",
    answer:
      "Yes — that is exactly what the free assessment call is for. Apply through the admissions page and we will arrange one with the teacher who would take the class.",
  },
];

export const values: Feature[] = [
  {
    title: "Authenticity",
    description:
      "We teach from established texts through teachers with verifiable qualifications and, where relevant, connected chains of transmission.",
    icon: "shield",
  },
  {
    title: "Excellence (iḥsān)",
    description:
      "Lessons are planned, assessed and reviewed. A teacher who is unprepared has not met our standard, however knowledgeable they are.",
    icon: "star",
  },
  {
    title: "Access",
    description:
      "Teaching online means that where a student lives never decides whether they can study. A share of places each term is reserved for those who could not otherwise attend.",
    icon: "users",
  },
  {
    title: "Honesty",
    description:
      "Reports say what is actually happening. If a student is behind, parents hear it from us early — not at the end of the year.",
    icon: "pen",
  },
  {
    title: "Adab",
    description:
      "Character is part of the curriculum. How a student treats their teacher and classmates is assessed alongside what they have memorised.",
    icon: "heart",
  },
  {
    title: "Openness",
    description:
      "Students of every background, madhhab and level of prior knowledge are welcome. We teach the tradition; we do not run a faction.",
    icon: "globe",
  },
];

/** Programme options for the application form, grouped by category. */
/** Programme choices for the application form — one per discipline taught. */
export const programmeOptions = courses.map((course) => course.title);
