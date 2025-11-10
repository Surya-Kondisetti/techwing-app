import { Certificate, Event, Job, Placement, Testimonial } from '@/types';

export const INDUSTRY_IMMERSIONS = [
  { id: '1', name: 'AWS Academy', icon: '☁️', color: '#FF9900' },
  { id: '2', name: 'Cisco Academy', icon: '🌐', color: '#1BA0D7' },
  { id: '3', name: 'Red Hat Academy', icon: '🐧', color: '#EE0000' },
  { id: '4', name: 'CompTIA Academy', icon: '🔐', color: '#C8102E' },
  { id: '5', name: 'Celonis Academy', icon: '⚡', color: '#0064D2' },
];

export const CERTIFICATIONS: Certificate[] = [
  {
    id: '1',
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    description: 'Professional level AWS certification',
    verificationUrl: 'https://aws.amazon.com/verification',
  },
  {
    id: '2',
    name: 'Oracle Certified Java Developer',
    issuer: 'Oracle',
    description: 'Professional Java SE certification',
    verificationUrl: 'https://education.oracle.com/verify',
  },
  {
    id: '3',
    name: 'Red Hat Certified System Administrator',
    issuer: 'Red Hat',
    description: 'RHCSA certification',
    verificationUrl: 'https://rhtapps.redhat.com/verify',
  },
  {
    id: '4',
    name: 'Docker Certified Associate',
    issuer: 'Docker',
    description: 'Docker containerization certification',
  },
  {
    id: '5',
    name: 'CCNA',
    issuer: 'Cisco',
    description: 'Cisco Certified Network Associate',
    verificationUrl: 'https://cisco.com/verify',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    course: 'JFS+AWS',
    rating: 5,
    text: 'TechWing transformed my career! The instructors are phenomenal and the hands-on projects gave me real-world experience.',
    image: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: '2',
    name: 'Rahul Kumar',
    course: 'DevOps+JFS',
    rating: 5,
    text: 'Best training institute! Got placed in a top MNC with a great package. The mock interviews really helped.',
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: '3',
    name: 'Ananya Reddy',
    course: 'GenAI+AWS',
    rating: 5,
    text: 'The GenAI course is cutting-edge. I learned everything from basics to building production AI apps.',
    image: 'https://i.pravatar.cc/150?img=9',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    course: 'UI/UX+JFS',
    rating: 5,
    text: 'Perfect blend of design and development. Now I can build beautiful and functional applications.',
    image: 'https://i.pravatar.cc/150?img=15',
  },
];

export const PLACEMENTS: Placement[] = [
  {
    id: '1',
    studentName: 'Aditya Patel',
    company: 'Google',
    package: '₹28 LPA',
    role: 'Software Engineer',
    image: 'https://i.pravatar.cc/150?img=33',
    date: '2024-01',
  },
  {
    id: '2',
    studentName: 'Sneha Iyer',
    company: 'Amazon',
    package: '₹32 LPA',
    role: 'Cloud Engineer',
    image: 'https://i.pravatar.cc/150?img=10',
    date: '2024-02',
  },
  {
    id: '3',
    studentName: 'Rohan Gupta',
    company: 'Microsoft',
    package: '₹35 LPA',
    role: 'Full Stack Developer',
    image: 'https://i.pravatar.cc/150?img=13',
    date: '2024-02',
  },
  {
    id: '4',
    studentName: 'Meera Nair',
    company: 'Accenture',
    package: '₹18 LPA',
    role: 'DevOps Engineer',
    image: 'https://i.pravatar.cc/150?img=20',
    date: '2024-03',
  },
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'AI/ML Workshop',
    description: 'Hands-on workshop on building AI models with Python',
    date: '2024-12-15',
    type: 'tech',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
  },
  {
    id: '2',
    title: 'Tech Fest 2024',
    description: 'Annual technology festival with competitions and prizes',
    date: '2024-12-20',
    type: 'recreation',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
  },
  {
    id: '3',
    title: 'AWS Cloud Summit',
    description: 'Industry experts sharing insights on cloud architecture',
    date: '2024-12-25',
    type: 'tech',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
  },
];

export const JOBS: Job[] = [
  {
    id: '1',
    title: 'Full Stack Developer',
    company: 'Tech Solutions Inc',
    location: 'Bangalore',
    type: 'Full-time',
    experience: '0-2 years',
    salary: '₹6-8 LPA',
    description: 'Looking for Java Full Stack developers with knowledge of Spring Boot and React',
    postedDate: '2024-11-01',
  },
  {
    id: '2',
    title: 'Cloud Engineer',
    company: 'CloudFirst Systems',
    location: 'Hyderabad',
    type: 'Full-time',
    experience: '1-3 years',
    salary: '₹8-12 LPA',
    description: 'AWS certified professionals needed for cloud infrastructure projects',
    postedDate: '2024-11-05',
  },
];
