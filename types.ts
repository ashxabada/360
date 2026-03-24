export interface Project {
  id: string;
  name: string;
  location: string;
  year: string;
  status: 'completed' | 'upcoming';
  description: string;
  images: string[];
  sqm?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  project: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source: 'chatbot' | 'contact';
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  [key: string]: string;
}
