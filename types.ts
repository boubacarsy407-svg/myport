
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon?: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  price: string;
  description: string;
  duration: string;
  link: string;
  category: 'Cloud' | 'Dev' | 'Electronics';
}

export interface SiteSettings {
  adminPassword: string;
  tagline: string;
  bio: string;
  profileImage: string;
}
