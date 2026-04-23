# Portfolio Website Setup Guide

Welcome! This guide will help you customize and launch your portfolio website.

## 🎯 Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to see your portfolio!

## 📝 Customization Steps

### Step 1: Update Personal Information

Edit `src/data/portfolioData.ts`:

```typescript
export const portfolioData: PortfolioData = {
  personal: {
    name: 'Your Name',                    // ← Change this
    role: 'Your Role',                    // ← Change this
    introduction: 'Your introduction',    // ← Change this
    about: 'Your about text',             // ← Change this
    profileImage: '/images/profile.jpg',
    resumeUrl: '/resume.pdf',
  },
  // ... continue editing
};
```

**What to update:**
- ✏️ Name, role, and introduction
- ✏️ About section text
- ✏️ Skills list (add/remove as needed)
- ✏️ Projects with descriptions and links
- ✏️ Certifications
- ✏️ Social media links

### Step 2: Add Your Images

#### Profile Image
1. Replace `public/images/profile.jpg` with your photo
2. Recommended size: 800x800px
3. Format: JPG or PNG

#### Project Images
1. Add images to `public/images/projects/`
2. Name them to match your `portfolioData.ts`:
   - `movie-explorer.jpg`
   - `lms.jpg`
   - `portfolio.jpg`
3. Recommended size: 1200x750px (16:10 ratio)

#### Certificate Images
1. Add images to `public/images/certificates/`
2. Name them to match your `portfolioData.ts`:
   - `web-dev-fundamentals.jpg`
   - `js-advanced.jpg`
   - `react-dev.jpg`
3. Recommended size: 1200x900px (4:3 ratio)

#### Resume PDF
1. Replace `public/resume.pdf` with your resume
2. Keep the filename as `resume.pdf`

### Step 3: Update SEO Meta Tags

Edit `index.html`:

```html
<!-- Update these lines -->
<title>Your Name - Your Role | Portfolio</title>
<meta name="title" content="Your Name - Your Role | Portfolio" />
<meta name="description" content="Your description here" />
<meta name="author" content="Your Name" />

<!-- Update Open Graph tags -->
<meta property="og:url" content="https://your-domain.com/" />
<meta property="og:title" content="Your Name - Your Role | Portfolio" />
<meta property="og:description" content="Your description" />

<!-- Update Twitter tags -->
<meta property="twitter:url" content="https://your-domain.com/" />
<meta property="twitter:title" content="Your Name - Your Role | Portfolio" />
```

### Step 4: Customize Theme Colors (Optional)

Edit `src/styles/index.css`:

```css
:root {
  /* Primary accent color - used for buttons, links, highlights */
  --accent-color: #8b5cf6;        /* Purple - change to your brand color */
  --accent-hover: #7c3aed;        /* Darker shade for hover states */
  
  /* Gradient used in headings and buttons */
  --gradient-primary: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  
  /* You can also customize other colors */
  --bg-color: #0a0a0a;           /* Dark mode background */
  --text-color: #ffffff;          /* Dark mode text */
}
```

**Popular color schemes:**
- 🟣 Purple/Pink (default): `#8b5cf6` to `#ec4899`
- 🔵 Blue/Cyan: `#3b82f6` to `#06b6d4`
- 🟢 Green/Teal: `#10b981` to `#14b8a6`
- 🔴 Red/Orange: `#ef4444` to `#f97316`

## 🎨 Design Customization

### Change Section Order

Edit `src/App.tsx` to reorder sections:

```typescript
<main style={{ marginTop: '80px' }}>
  <HeroSection {...} />
  <AboutSection {...} />
  <SkillsSection {...} />      // ← Reorder these
  <ProjectsSection {...} />    // ← as you like
  <CertificationsSection {...} />
  <ContactSection {...} />
</main>
```

### Hide Sections

Comment out sections you don't need:

```typescript
{/* <CertificationsSection certificates={portfolioData.certificates} /> */}
```

### Add More Skills

In `src/data/portfolioData.ts`:

```typescript
skills: [
  {
    name: 'Python',
    icon: 'python',           // Icon name (you'll need to add the SVG)
    category: 'backend',      // 'frontend', 'backend', or 'tools'
  },
  // ... add more
]
```

### Add More Projects

```typescript
projects: [
  {
    id: 'unique-id',
    title: 'Project Name',
    description: 'Project description...',
    image: '/images/projects/project-name.jpg',
    techStack: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/username/repo',
    liveUrl: 'https://project-demo.com',  // Optional
  },
  // ... add more
]
```

## 🔧 Advanced Customization

### Enable Typing Animation

In `src/App.tsx`:

```typescript
<HeroSection
  // ... other props
  enableTypingAnimation={true}  // ← Change to true
/>
```

### Customize Contact Form

The contact form currently simulates submission. To connect a real backend:

1. Edit `src/components/ContactSection.tsx`
2. Find the `handleSubmit` function
3. Replace the simulated API call with your endpoint:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;

  setIsSubmitting(true);
  
  try {
    // Replace with your API endpoint
    const response = await fetch('https://your-api.com/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    
    if (response.ok) {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setSubmitStatus('error');
    }
  } catch (error) {
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};
```

**Popular form services:**
- [Formspree](https://formspree.io/) - Easy form backend
- [EmailJS](https://www.emailjs.com/) - Send emails from JavaScript
- [Netlify Forms](https://www.netlify.com/products/forms/) - Built-in if using Netlify

### Add GitHub Stats (Optional)

The portfolio includes GitHub integration support. To enable:

1. Ensure `github` section is in `portfolioData.ts`:
```typescript
github: {
  username: 'your-github-username',
  statsEnabled: true,
}
```

2. Implement GitHub stats display (requires GitHub API integration)

## 🚀 Testing Before Deployment

### 1. Test Locally
```bash
npm run dev
```

Check:
- ✅ All sections display correctly
- ✅ Navigation works smoothly
- ✅ Theme toggle works
- ✅ All images load
- ✅ Resume downloads
- ✅ Social links work
- ✅ Contact form validates
- ✅ Responsive on mobile (use DevTools)

### 2. Build for Production
```bash
npm run build
```

Should complete without errors.

### 3. Preview Production Build
```bash
npm run preview
```

Test the production build locally.

### 4. Check for TypeScript Errors
```bash
npx tsc --noEmit
```

Should show no errors.

## 📱 Mobile Testing

Test on different screen sizes:

1. Open DevTools (F12)
2. Click device toolbar icon
3. Test these sizes:
   - 📱 iPhone SE (375px)
   - 📱 iPhone 12 Pro (390px)
   - 📱 iPad (768px)
   - 💻 Desktop (1920px)

## 🎯 Performance Optimization

### Optimize Images

Before adding images:

1. **Compress images** using:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)

2. **Recommended sizes:**
   - Profile: 800x800px, < 200KB
   - Projects: 1200x750px, < 300KB
   - Certificates: 1200x900px, < 400KB

3. **Use WebP format** for better compression (optional)

### Check Performance

Run Lighthouse audit:
1. Open DevTools
2. Go to Lighthouse tab
3. Click "Generate report"
4. Target scores: 90+ for all categories

## 🐛 Troubleshooting

### Images not showing
- Check file paths match exactly (case-sensitive)
- Ensure images are in `public/images/` directory
- Verify image file extensions (.jpg, .png)

### Theme not saving
- Check browser allows localStorage
- Try in incognito mode to test
- Clear browser cache

### Build errors
- Run `npm install` to ensure all dependencies
- Check for TypeScript errors: `npx tsc --noEmit`
- Review error messages in terminal

### Styling issues
- Clear browser cache (Ctrl+Shift+R)
- Check CSS file imports
- Verify CSS variable names

## 📚 Next Steps

1. ✅ Complete all customization steps above
2. ✅ Test thoroughly on different devices
3. ✅ Optimize all images
4. ✅ Update SEO meta tags
5. ✅ Build and test production version
6. 🚀 Deploy! (See DEPLOYMENT.md)

## 💡 Tips

- **Start simple**: Get basic info working first, then customize
- **Test often**: Check changes in browser after each edit
- **Use Git**: Commit changes regularly
- **Mobile first**: Always test on mobile devices
- **Ask for feedback**: Show to friends before deploying

## 🆘 Need Help?

- Check `README.md` for technical details
- See `DEPLOYMENT.md` for deployment guides
- Review component files for implementation details
- Search for error messages online

---

Good luck with your portfolio! 🎉
