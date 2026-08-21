export type Division = 
  | 'All'
  | 'Women'
  | 'Men'
  | 'New Faces'
  | 'High Fashion'
  | 'Curve'
  | 'Editorial'
  | 'Commercial';

export interface Model {
  id: string;
  name: string;
  codeName?: string;
  division: Division;
  isTopModel: boolean;
  featuredInPageRef?: boolean; // Megan, Amy, Rachel, Elena, Afyna from the page.jfif
  image: string;
  secondaryImage: string;
  polaroids: string[];
  height: string; // e.g. "5'11\" / 180cm"
  heightCm: number;
  bust: string;
  waist: string;
  hips: string;
  shoes: string;
  eyes: string;
  hair: string;
  dressSize: string;
  location: string;
  nationality: string;
  instagram: string;
  bio: string;
  recentCampaigns: string[];
  runwayShows: string[];
  verified: boolean;
  experienceYears: number;
}

export interface CoachingProgram {
  id: string;
  title: string;
  category: 'Mentorship' | 'Management' | 'Coaching';
  duration: string;
  level: 'Beginner' | 'Emerging Talent' | 'Pro Runway';
  description: string;
  curriculum: string[];
  coach: string;
  coachRole: string;
  coachImage: string;
  price: string;
  spotsLeft: number;
}

export interface ScoutingApplication {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  age: number;
  city: string;
  country: string;
  heightCm: number;
  bust: string;
  waist: string;
  hips: string;
  eyeColor: string;
  hairColor: string;
  instagram: string;
  experienceLevel: string;
  bio: string;
  headshotUrl: string;
  fullBodyUrl: string;
  profileUrl: string;
  naturalUrl: string;
  submittedAt?: string;
}

export interface CastingInquiry {
  id?: string;
  clientName: string;
  companyOrBrand: string;
  email: string;
  phone: string;
  projectType: 'Haute Couture Runway' | 'Editorial Campaign' | 'E-Commerce / Lookbook' | 'Commercial / TVC' | 'Billboard / Print' | 'Fitting / Showroom';
  dates: string;
  location: string;
  selectedModelIds: string[];
  budgetTier: string;
  creativeBrief: string;
}

export interface EditorialArticle {
  id: string;
  title: string;
  subtitle: string;
  category: 'Fashion Week' | 'Cover Story' | 'Behind The Lens' | 'Industry Insights';
  date: string;
  readTime: string;
  coverImage: string;
  author: string;
  authorRole: string;
  content: string[];
  featuredModels: string[];
  gallery: string[];
}

export type ActivePage = 
  | 'home'
  | 'roster'
  | 'mentorship'
  | 'scouting'
  | 'campaigns'
  | 'castings'
  | 'about';
