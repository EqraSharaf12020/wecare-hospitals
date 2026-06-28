export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
  experience: string;
  qualifications: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  treatment: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
}

