# Design Document: Portfolio Website

## Overview

The portfolio website is a modern, single-page application (SPA) designed to showcase a full-stack developer's professional profile, technical skills, projects, certifications, and contact information. The application emphasizes visual appeal through glassmorphism design aesthetics, smooth animations, and comprehensive dark/light theme support.

### Core Design Principles

1. **Component-Based Architecture**: Modular React components for maintainability and reusability
2. **Responsive-First Design**: Mobile-first CSS approach ensuring optimal experience across all devices
3. **Performance Optimization**: Lazy loading, image optimization, and minimal bundle size for fast load times
4. **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation support
5. **Progressive Enhancement**: Core functionality works without JavaScript, enhanced features layer on top

### Technology Stack

- **Frontend Framework**: React 18+ with functional components and hooks
- **Styling**: CSS Modules or Tailwind CSS for scoped, maintainable styles
- **State Management**: React Context API for theme state, local component state for UI interactions
- **Form Handling**: React Hook Form or native form handling with validation
- **Animations**: Framer Motion or CSS animations for smooth transitions
- **Build Tool**: Vite or Create React App for development and production builds
- **Deployment**: Vercel or Netlify with automatic CI/CD from GitHub

## Architecture

### High-Level Architecture

The application follows a component-based architecture with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│         Application Shell               │
│  ┌───────────────────────────────────┐  │
│  │      Theme Provider               │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Navigation Bar           │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Hero Section             │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    About Section            │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Skills Section           │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Projects Section         │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Certifications Section   │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Contact Section          │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    Footer                   │  │  │
│  │  └─────────────────────────────┘  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Component Hierarchy

```
App
├── ThemeProvider (Context)
│   ├── NavigationBar
│   │   ├── NavLinks
│   │   └── ThemeToggle
│   ├── HeroSection
│   │   ├── ProfileImage
│   │   ├── TypingAnimation
│   │   └── CTAButtons
│   ├── AboutSection
│   ├── SkillsSection
│   │   └── SkillCard[]
│   ├── ProjectsSection
│   │   └── ProjectCard[]
│   ├── CertificationsSection
│   │   ├── CertificateCard[]
│   │   └── CertificateModal
│   ├── ContactSection
│   │   ├── ContactForm
│   │   └── SocialLinks
│   └── Footer
```

### Data Flow

1. **Theme Management**: Theme state managed via React Context, persisted to localStorage
2. **Navigation**: Smooth scroll triggered by nav link clicks, active section tracked via Intersection Observer
3. **Form Submission**: Contact form data validated client-side, submitted via API endpoint or email service
4. **GitHub Integration**: GitHub stats fetched on mount, cached for session duration

## Components and Interfaces

### Core Components

#### 1. ThemeProvider

**Purpose**: Manages global theme state and provides theme context to all components

**Interface**:
```typescript
interface ThemeContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);
```

**Responsibilities**:
- Load theme preference from localStorage on mount
- Provide theme state and toggle function to children
- Persist theme changes to localStorage
- Apply theme class to document root

#### 2. NavigationBar

**Purpose**: Provides navigation links and theme toggle control

**Props**:
```typescript
interface NavigationBarProps {
  sections: string[]; // ['home', 'about', 'skills', 'projects', 'certifications', 'contact']
}
```

**Responsibilities**:
- Render navigation links for all sections
- Highlight active section based on scroll position
- Trigger smooth scroll to target section on click
- Remain sticky or fixed during scroll
- Collapse to hamburger menu on mobile

#### 3. HeroSection

**Purpose**: Display developer introduction and primary call-to-action

**Props**:
```typescript
interface HeroSectionProps {
  name: string;
  role: string;
  introduction: string;
  profileImage: string;
  resumeUrl: string;
  enableTypingAnimation?: boolean;
}
```

**Responsibilities**:
- Display profile image with appropriate sizing
- Render name, role (with optional typing animation), and introduction
- Provide "Download Resume" button that triggers file download
- Provide "Contact Me" button that scrolls to contact section

#### 4. SkillsSection

**Purpose**: Display technical skills in organized layout

**Props**:
```typescript
interface Skill {
  name: string;
  icon: string; // Icon identifier or SVG path
  category?: string; // 'frontend' | 'backend' | 'tools'
}

interface SkillsSectionProps {
  skills: Skill[];
}
```

**Responsibilities**:
- Render skill cards in responsive grid layout
- Display skill icon and name
- Apply hover effects on interaction
- Optionally group skills by category

#### 5. ProjectsSection

**Purpose**: Showcase portfolio projects with details and links

**Props**:
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

interface ProjectsSectionProps {
  projects: Project[];
}
```

**Responsibilities**:
- Render project cards in responsive grid
- Display project image, title, description, and tech stack
- Provide links to GitHub repository and live demo
- Apply hover effects with smooth transitions

#### 6. CertificationsSection

**Purpose**: Display certifications in gallery format

**Props**:
```typescript
interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialUrl?: string;
}

interface CertificationsSectionProps {
  certificates: Certificate[];
}
```

**Responsibilities**:
- Render certificates in gallery or card layout
- Open enlarged view or modal on certificate click
- Display certificate details (title, issuer, date)
- Provide link to credential verification if available

#### 7. ContactSection

**Purpose**: Provide contact form and social links

**Props**:
```typescript
interface SocialLink {
  platform: string; // 'github' | 'linkedin' | 'email' | 'instagram'
  url: string;
  icon: string;
}

interface ContactSectionProps {
  socialLinks: SocialLink[];
  onSubmit: (data: ContactFormData) => Promise<void>;
}
```

**Responsibilities**:
- Render contact form with name, email, and message fields
- Validate form inputs before submission
- Display validation errors inline
- Submit form data to backend or email service
- Display social media links with icons
- Show success/error messages after submission

#### 8. ContactForm

**Purpose**: Handle contact form input and validation

**Interface**:
```typescript
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
}
```

**Validation Rules**:
- Name: Required, minimum 2 characters
- Email: Required, valid email format
- Message: Required, minimum 10 characters

## Data Models

### Theme Configuration

```typescript
type Theme = 'light' | 'dark';

interface ThemeConfig {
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
```

### Portfolio Data Structure

```typescript
interface PortfolioData {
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
```

### Form Submission Response

```typescript
interface FormSubmissionResponse {
  success: boolean;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
}
```

## Error Handling

### Client-Side Error Handling

1. **Form Validation Errors**
   - Display inline error messages below invalid fields
   - Prevent form submission until all validations pass
   - Clear errors when user corrects input

2. **Network Errors**
   - Display user-friendly error message if form submission fails
   - Provide retry option
   - Log errors to console for debugging

3. **Resource Loading Errors**
   - Display placeholder or fallback image if images fail to load
   - Gracefully degrade if external resources (GitHub API) are unavailable
   - Show error boundary for unexpected React errors

4. **Theme Persistence Errors**
   - Fall back to default theme if localStorage is unavailable
   - Handle localStorage quota exceeded errors

### Error Boundary Implementation

```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Application error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### Validation Error Messages

- **Empty Name**: "Please enter your name"
- **Invalid Email**: "Please enter a valid email address"
- **Short Message**: "Message must be at least 10 characters"
- **Submission Failed**: "Failed to send message. Please try again or contact via email directly."

## Testing Strategy

### Overview

This portfolio website is primarily a UI-focused application with visual presentation, responsive design, and user interactions as core features. **Property-based testing is not applicable** for this project because:

1. The majority of requirements involve UI rendering, layout, and visual aesthetics
2. Component behavior is largely deterministic with specific user interactions
3. Form validation logic is simple and better tested with example-based tests
4. There are no complex algorithms, parsers, or data transformations that benefit from property-based testing

Instead, the testing strategy focuses on:
- **Unit tests** for component logic and form validation
- **Integration tests** for user workflows
- **Visual regression tests** for UI consistency
- **End-to-end tests** for critical user journeys

### Unit Testing

**Testing Framework**: Jest + React Testing Library

**Component Tests**:

1. **ThemeProvider**
   - Test theme toggle switches between light and dark
   - Test theme persistence to localStorage
   - Test theme loading from localStorage on mount
   - Test fallback to default theme if localStorage fails

2. **NavigationBar**
   - Test navigation links render correctly
   - Test smooth scroll triggered on link click
   - Test active section highlighting
   - Test mobile menu toggle functionality

3. **ContactForm**
   - Test validation for empty name field
   - Test validation for invalid email format
   - Test validation for short message (< 10 characters)
   - Test successful form submission with valid data
   - Test error display when submission fails
   - Test form reset after successful submission

4. **SkillCard**
   - Test skill name and icon render correctly
   - Test hover effect applies appropriate styles

5. **ProjectCard**
   - Test project details render correctly
   - Test GitHub link opens in new tab
   - Test live demo button only renders when liveUrl exists

### Integration Testing

**User Workflows**:

1. **Theme Switching Workflow**
   - User clicks theme toggle → theme changes → preference persisted → page reload shows saved theme

2. **Navigation Workflow**
   - User clicks nav link → page scrolls to section → active link updates

3. **Contact Form Workflow**
   - User fills form → submits → validation passes → message sent → success message shown

4. **Project Exploration Workflow**
   - User hovers over project card → hover effect appears → clicks GitHub link → opens repository

### Visual Regression Testing

**Tool**: Percy, Chromatic, or Playwright screenshots

**Test Cases**:
- Homepage in light mode (desktop, tablet, mobile)
- Homepage in dark mode (desktop, tablet, mobile)
- Contact form with validation errors
- Project cards hover state
- Certificate modal open state
- Navigation bar on scroll

### End-to-End Testing

**Tool**: Playwright or Cypress

**Critical Paths**:

1. **Complete Portfolio Tour**
   - Load homepage → navigate through all sections → verify content visibility

2. **Contact Form Submission**
   - Fill contact form → submit → verify success message

3. **Theme Persistence**
   - Toggle theme → reload page → verify theme persists

4. **Responsive Behavior**
   - Test on mobile viewport → verify hamburger menu → verify touch interactions

### Accessibility Testing

**Tools**: axe-core, Lighthouse, manual keyboard testing

**Test Cases**:
- All interactive elements keyboard accessible
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels on icon buttons
- Color contrast meets WCAG AA standards
- Focus indicators visible on all interactive elements

### Performance Testing

**Tools**: Lighthouse, WebPageTest

**Metrics**:
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Time to Interactive < 3.0s
- Cumulative Layout Shift < 0.1

**Optimization Checks**:
- Images optimized and properly sized
- CSS and JS minified
- Lazy loading implemented for below-fold content
- No render-blocking resources

### Test Coverage Goals

- Unit test coverage: > 80% for utility functions and form validation
- Integration test coverage: All major user workflows
- Visual regression: All unique UI states
- E2E coverage: Critical user journeys (theme toggle, navigation, contact form)

### Testing Best Practices

1. **Test user behavior, not implementation details**
   - Query by accessible roles and labels, not CSS classes
   - Test what users see and do, not internal state

2. **Keep tests maintainable**
   - Use data-testid sparingly, prefer semantic queries
   - Create reusable test utilities for common operations

3. **Test responsiveness**
   - Test key breakpoints (mobile, tablet, desktop)
   - Verify touch-friendly targets on mobile

4. **Mock external dependencies**
   - Mock GitHub API calls in unit tests
   - Mock form submission endpoints
   - Use MSW (Mock Service Worker) for API mocking

5. **Continuous testing**
   - Run unit tests on every commit
   - Run E2E tests before deployment
   - Run visual regression tests on PR creation

