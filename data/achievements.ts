export interface MeritScholarshipFeature {
  category: "Academic Recognition";
  title: string;
  awardAmount: string;
  awardLabel: string;
  institution: string;
  recognition: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  course: string;
  institution: string;
  achievement: string;
  score?: string;
}

export interface TechnicalRecognitionItem {
  id: string;
  title: string;
  platform: string;
  achievement: string;
}

export interface ProfessionalRecognitionItem {
  id: string;
  title: string;
  organization: string;
  recognition: string;
  status: string;
}

export const RECOGNITION_HEADER = {
  eyebrow: "// CERTIFICATIONS & RECOGNITION",
  titleStart: "Certifications &",
  titleAccent: "Recognition.",
  subtitle:
    "Academic merit recognition, IIT/NPTEL certifications, competitive programming distinction, and ongoing applied AI internship.",
} as const;

export const FEATURED_MERIT_SCHOLARSHIP: MeritScholarshipFeature = {
  category: "Academic Recognition",
  title: "SRMIST Merit Scholarship",
  awardAmount: "₹1,20,000",
  awardLabel: "Merit Scholarship Awarded",
  institution: "SRM Institute of Science and Technology",
  recognition: "Merit-based academic scholarship",
  description:
    "Recognized for academic performance and awarded a merit scholarship towards B.Tech tuition fees.",
};

export const ACADEMIC_CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: "nptel-java",
    title: "NPTEL Elite Certification",
    course: "Programming in Java",
    institution: "IIT / NPTEL",
    achievement: "Elite certification",
    score: "75%",
  },
  {
    id: "nptel-oop",
    title: "NPTEL Certification",
    course: "Fundamentals of Object-Oriented Programming",
    institution: "IIT Roorkee / NPTEL",
    achievement: "Elite certification",
  },
] as const;

export const TECHNICAL_RECOGNITION: TechnicalRecognitionItem = {
  id: "hackerrank-python",
  title: "HackerRank — 5-Star Python",
  platform: "HackerRank",
  achievement: "5-Star rating in Python programming",
};

export const PROFESSIONAL_RECOGNITION: ProfessionalRecognitionItem = {
  id: "iitm-ai-internship",
  title: "IIT Madras — AI Internship",
  organization: "NIRMAAN Pre-Incubator, IIT Madras",
  recognition: "AI Internship / MentiScope contribution",
  status: "Ongoing",
};
