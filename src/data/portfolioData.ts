import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'James Chua',
    role: 'Aspiring Full-Stack Developer',
    introduction:
      'Passionate IT student with a love for creating elegant web solutions and exploring new technologies.',
    about:
      'I am an IT student with a strong interest in web development, programming, and software engineering. I enjoy building projects that solve real-world problems and continuously learning new technologies to expand my skill set. My goal is to become a proficient full-stack developer and contribute to innovative software solutions.',
    profileImage: '/images/profile.jpg',
    resumeUrl: '/resume.pdf',
  },
  skills: [
    {
      name: 'HTML',
      icon: 'html5',
      category: 'frontend',
    },
    {
      name: 'CSS',
      icon: 'css3',
      category: 'frontend',
    },
    {
      name: 'JavaScript',
      icon: 'javascript',
      category: 'frontend',
    },
    {
      name: 'React',
      icon: 'react',
      category: 'frontend',
    },
    {
      name: 'PHP',
      icon: 'php',
      category: 'backend',
    },
    {
      name: 'Node.js',
      icon: 'nodejs',
      category: 'backend',
    },
    {
      name: 'MySQL',
      icon: 'mysql',
      category: 'backend',
    },
    {
      name: 'Git/GitHub',
      icon: 'git',
      category: 'tools',
    },
  ],
  projects: [
    {
      id: 'movie-explorer',
      title: 'Movie API Project',
      description:
        'A responsive web application for browsing and searching movies using a public API. Features include movie details, ratings, and user reviews.',
      image: '/images/projects/movie-explorer.jpg',
      techStack: ['PHP', 'JavaScript', 'CSS', 'REST API'],
      githubUrl: 'https://github.com/johndoe/movie-explorer',
      liveUrl: 'https://movie-explorer-demo.vercel.app',
    },
    {
      id: 'lms',
      title: 'Simple Website',
      description:
        'A comprehensive platform for managing courses, assignments, and student progress. Built with modern web technologies and a focus on user experience.',
      image: '/images/projects/lms.jpg',
      techStack: ['React', 'Node.js', 'MySQL', 'Express'],
      githubUrl: 'https://github.com/johndoe/learning-management-system',
    },
    {
      id: 'portfolio',
      title: 'Personal Portfolio Website',
      description:
        'A modern, responsive portfolio website showcasing projects, skills, and certifications with dark/light mode support.',
      image: '/images/projects/portfolio.jpg',
      techStack: ['React', 'TypeScript', 'CSS Modules', 'Vite'],
      githubUrl: 'https://github.com/johndoe/portfolio-website',
      liveUrl: 'https://johndoe-portfolio.vercel.app',
    },
  ],
  certificates: [
    {
      id: 'cert-1',
      title: 'CCNA Cisco 1',
      issuer: 'Cisco',
      date: '2025-06',
      image: '/images/certificates/web-dev-fundamentals.jpg',
      credentialUrl: 'https://example.com/credentials/12345',
    },
    {
      id: 'cert-2',
      title: 'AWS AICon Seminar',
      issuer: 'Amazon Web Services',
      date: '2026-04',
      image: '/images/certificates/js-advanced.jpg',
      credentialUrl: 'https://example.com/credentials/67890',
    },
    {
      id: 'cert-3',
      title: 'React Development',
      issuer: 'Frontend Masters',
      date: '2024-01',
      image: '/images/certificates/react-dev.jpg',
    },
  ],
  social: [
    {
      platform: 'github',
      url: 'https://github.com/johndoe',
      icon: 'github',
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/johndoe',
      icon: 'linkedin',
    },
    {
      platform: 'email',
      url: 'mailto:john.doe@example.com',
      icon: 'email',
    },
    {
      platform: 'instagram',
      url: 'https://instagram.com/johndoe',
      icon: 'instagram',
    },
  ],
  github: {
    username: 'johndoe',
    statsEnabled: true,
  },
};
