export interface CourseFact {
  id: string;
  label: string;
  value: string;
  subtext?: string;
  iconName: string;
}

export interface CourseBenefit {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface SyllabusModule {
  id: number;
  moduleNumber: string;
  title: string;
  duration?: string;
  topics: string[];
  testAssignment?: string;
}

export interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  iconSrc: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  otherInterest?: string;
  message?: string;
}
