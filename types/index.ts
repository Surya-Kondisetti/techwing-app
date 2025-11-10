export interface Course {
  id: string;
  name: string;
  shortName: string;
  description: string;
  duration: string;
  icon: string;
  color: string;
  curriculum: string[];
  certifications: string[];
  type: 'solo' | 'combo';
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  description: string;
  verificationUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  rating: number;
  text: string;
  image: string;
  videoUrl?: string;
}

export interface Placement {
  id: string;
  studentName: string;
  company: string;
  package: string;
  role: string;
  image: string;
  date: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent';
  qrCode?: string;
}

export interface MockInterview {
  id: string;
  studentId: string;
  date: string;
  marks: number;
  feedback: string;
  interviewer: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  description: string;
  postedDate: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'tech' | 'recreation';
  image: string;
}
