/** The five disciplines the Foundation teaches. */
export type CourseCategory =
  | "quran"
  | "syntax"
  | "morphology"
  | "rhetoric"
  | "prosody";

export type CourseLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "All levels";

export interface Course {
  slug: string;
  title: string;
  category: CourseCategory;
  level: CourseLevel;
  ageRange: string;
  summary: string;
  schedule: string;
  duration: string;
  classSize: string;
  featured: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface HeroSlide {
  /** Small pill above the headline. */
  eyebrow: string;
  arabic: string;
  /** English rendering of the Arabic line, shown to screen readers and sighted
      users alike so the calligraphy is never the only carrier of meaning. */
  arabicMeaning: string;
  titleStart: string;
  /** Emphasised fragment inside the headline. */
  titleAccent: string;
  titleEnd: string;
  description: string;
}

export interface GalleryItem {
  title: string;
  caption: string;
  category: string;
  icon: IconName;
  tone: "brand" | "crimson" | "gold" | "deep";
}

export type IconName =
  | "book"
  | "users"
  | "clock"
  | "star"
  | "check"
  | "shield"
  | "calendar"
  | "video"
  | "globe"
  | "target"
  | "eye"
  | "pen"
  | "heart"
  | "chart"
  | "graduation"
  | "mail"
  | "phone"
  | "pin"
  | "message";
