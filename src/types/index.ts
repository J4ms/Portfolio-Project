// Theme Types
export type Theme = 'light' | 'dark';

export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

// Skill Types
export interface Skill {
  name: string;
  icon: string;
  category?: 'frontend' | 'backend' | 'tools';
}

// Project Types
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

// Certificate Types
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialUrl?: string;
}

// Social Link Types
export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'instagram';
  url: string;
  icon: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface FormSubmissionResponse {
  success: boolean;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
}

// Portfolio Data Structure
export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    introduction: string;
    about: string;
    profileImage: string;
    resumeUrl: string;
  };
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  social: SocialLink[];
  github?: {
    username: string;
    statsEnabled: boolean;
  };
}
