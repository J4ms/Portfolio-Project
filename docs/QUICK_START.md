# 🚀 Quick Start Guide

Get your portfolio running in 5 minutes!

## Step 1: Install & Run (2 min)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: `http://localhost:5173` 🎉

## Step 2: Customize Your Info (2 min)

Edit `src/data/portfolioData.ts`:

```typescript
personal: {
  name: 'Your Name Here',           // ← Change
  role: 'Your Role Here',           // ← Change
  introduction: 'Your intro...',    // ← Change
  about: 'Your about text...',      // ← Change
  // ...
}
```

## Step 3: Add Your Images (1 min)

Replace these files:
- `public/images/profile.jpg` - Your photo
- `public/resume.pdf` - Your resume

## That's It! 🎊

Your portfolio is now running with your information.

## Next Steps

### For Full Customization:
📖 Read `SETUP_GUIDE.md`

### For Deployment:
🚀 Read `DEPLOYMENT.md`

### For Technical Details:
📚 Read `README.md`

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npx tsc --noEmit    # Check TypeScript errors
```

## Need Help?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. See `IMPLEMENTATION_SUMMARY.md` for what's included
3. Review component files for implementation details

## Quick Customization Tips

### Change Colors
Edit `src/styles/index.css`:
```css
--accent-color: #8b5cf6;  /* Your brand color */
```

### Update SEO
Edit `index.html`:
```html
<title>Your Name - Your Role | Portfolio</title>
<meta name="description" content="Your description" />
```

### Add More Projects
Edit `src/data/portfolioData.ts`:
```typescript
projects: [
  {
    id: 'new-project',
    title: 'New Project',
    description: '...',
    image: '/images/projects/new-project.jpg',
    techStack: ['React', 'Node.js'],
    githubUrl: 'https://github.com/...',
  },
  // Add more...
]
```

---

**Ready to deploy?** Follow `DEPLOYMENT.md` for Vercel, Netlify, or GitHub Pages! 🚀
