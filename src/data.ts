import { NavItem, ServiceItem, StatItem, WhyChooseUsItem, DoctorItem, TestimonialItem, NewsItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Departments', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'News', href: '#news' },
  { label: 'Emergency', href: '#emergency' },
];

export const HERO_STATS: StatItem[] = [
  { value: '24/7', label: 'Emergency Care' },
  { value: '120+', label: 'Specialist Doctors' },
  { value: '50k+', label: 'Recovered Patients' },
  { value: '15+', label: 'Centers of Excellence' },
];

export const HOSPITAL_SERVICES: ServiceItem[] = [
  {
    id: 'cardiology',
    title: 'Cardiology & Heart Care',
    description: 'Comprehensive cardiac diagnostics, interventional cardiology, and dedicated coronary care units.',
    iconName: 'HeartPulse',
    features: ['ECG & Echocardiogram', 'Angioplasty & Stenting', '24/7 Cardiac Emergency'],
  },
  {
    id: 'neurology',
    title: 'Neurology & Neurosurgery',
    description: 'Advanced diagnosis and treatment for stroke, epilepsy, spine disorders, and neurological trauma.',
    iconName: 'Brain',
    features: ['Acute Stroke Unit', 'Neuro-Rehabilitation', 'Advanced MRI & CT Scanning'],
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics & Joint Replacement',
    description: 'Specialized care for bone injuries, sports trauma, minimally invasive arthroscopy, and joint replacement.',
    iconName: 'Bone',
    features: ['Total Knee & Hip Replacement', 'Sports Medicine Care', 'Pediatric Orthopedics'],
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics & Neonatology',
    description: 'Gentle, specialized medical care for infants, children, and adolescents with state-of-the-art NICU.',
    iconName: 'Baby',
    features: ['Level III NICU', 'Pediatric Surgery', 'Child Vaccination Program'],
  },
  {
    id: 'emergency',
    title: 'Trauma & Critical Care',
    description: 'Round-the-clock rapid emergency response equipped to handle severe trauma and critical life support.',
    iconName: 'Siren',
    features: ['Dedicated Trauma Bay', 'Advanced ICU Support', 'Air & Ground Ambulance'],
  },
  {
    id: 'diagnostics',
    title: 'Advanced Diagnostics & Lab',
    description: 'Accurate, rapid pathology and radiology testing powered by modern automated laboratory technology.',
    iconName: 'Microscope',
    features: ['3T MRI & 128-Slice CT', 'Fully Automated Pathology', 'Same-Day Test Reports'],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'tech',
    title: 'Cutting-Edge Robotic Surgery',
    description: 'Equipped with da Vinci surgical systems for ultra-precise, minimally invasive procedures with faster recovery.',
    iconName: 'Cpu',
  },
  {
    id: 'team',
    title: 'Multi-Disciplinary Specialists',
    description: 'Over 120 board-certified physicians collaborating across specialties to design your tailored treatment plan.',
    iconName: 'Users',
  },
  {
    id: 'care',
    title: 'Compassionate Patient Comfort',
    description: 'Private healing suites, gourmet clinical nutrition, and dedicated patient navigators for seamless stays.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'speed',
    title: 'Zero Wait-Time Emergency',
    description: 'Streamlined triage protocol ensuring immediate medical evaluation upon arrival in trauma situations.',
    iconName: 'Timer',
  },
];

export const DOCTORS: DoctorItem[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins',
    role: 'Chief of Cardiology',
    department: 'Cardiology',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    experience: '18+ Years Experience',
    qualifications: 'MD, FACC - Harvard Medical School',
  },
  {
    id: 'doc-2',
    name: 'Dr. Marcus Vance',
    role: 'Head of Lead Neurosurgery',
    department: 'Neurology',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    experience: '22+ Years Experience',
    qualifications: 'MD, PhD - Johns Hopkins University',
  },
  {
    id: 'doc-3',
    name: 'Dr. Elena Rostova',
    role: 'Pediatric Specialist',
    department: 'Pediatrics',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    experience: '14+ Years Experience',
    qualifications: 'MD - Stanford University School of Medicine',
  },
  {
    id: 'doc-4',
    name: 'Dr. David Kim',
    role: 'Orthopedic Surgeon',
    department: 'Orthopedics',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    experience: '16+ Years Experience',
    qualifications: 'MD, FAAOS - UCLA Medical Center',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    patientName: 'Robert Langdon',
    treatment: 'Coronary Bypass Surgery',
    comment: 'The cardiac team at WeCare literally saved my life. From emergency admission to intensive care and rehab, the level of empathy and surgical skill was extraordinary.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'test-2',
    patientName: 'Maria Fernandez',
    treatment: 'Total Knee Replacement',
    comment: 'I was walking within 24 hours after my robotic joint surgery! Dr. Kim and the nursing staff made sure my pain was controlled and my recovery was swift.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'test-3',
    patientName: 'James & Emily Chen',
    treatment: 'Neonatal Intensive Care (NICU)',
    comment: 'When our twins arrived 6 weeks early, the NICU nurses treated them like their own children. We will forever be grateful to WeCare Hospitals.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
];

export const LATEST_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'WeCare Introduces Next-Gen AI Assisted Cardiology Diagnostics',
    category: 'Medical Innovation',
    date: 'June 24, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80',
    summary: 'Our new artificial intelligence algorithm detects early cardiac anomalies up to 40% faster than traditional screening methods.',
  },
  {
    id: 'news-2',
    title: 'Tips for Maintaining Joint Health Through Active Senior Years',
    category: 'Wellness & Prevention',
    date: 'June 18, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80',
    summary: 'Dr. David Kim shares actionable daily mobility habits and nutritional guidance to prevent cartilage degradation.',
  },
  {
    id: 'news-3',
    title: 'WeCare Hospitals Awarded JCI Gold Seal of Approval for 5th Consecutive Year',
    category: 'Hospital Awards',
    date: 'June 10, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=700&q=80',
    summary: 'Joint Commission International recognizes our unwavering adherence to rigorous global patient safety and hygiene benchmarks.',
  },
];

