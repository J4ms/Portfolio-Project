# Quick Deploy to Vercel Guide

## Step 1: Prepare Your Project

First, make sure your personal information is updated:

1. Open `src/data/portfolioData.ts`
2. Update your name, role, about, skills, projects, etc.
3. Add your profile image to `public/images/profile.jpg`
4. Add your resume to `public/resume.pdf`

## Step 2: Push to GitHub

1. **Create a new repository on GitHub**
   - Go to https://github.com/new
   - Name it something like `portfolio-website`
   - Don't initialize with README (we already have files)
   - Click "Create repository"

2. **Push your code** (run these commands in Command Prompt):
   ```cmd
   cd C:\code\portfolio-website
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` with your GitHub username.

## Step 3: Deploy on Vercel

1. **Go to Vercel**
   - Visit https://vercel.com
   - Click "Sign Up" (use your GitHub account)

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find your `portfolio-website` repository
   - Click "Import"

3. **Configure Project**
   - Vercel will auto-detect it's a Vite project
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - Click "Deploy"

4. **Wait for Deployment**
   - Vercel will build and deploy your site (takes 1-2 minutes)
   - You'll get a URL like: `https://your-portfolio-xyz.vercel.app`

## Step 4: Custom Domain (Optional)

If you have a custom domain:

1. Go to your project on Vercel
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `jameschua.com`)
4. Follow the DNS instructions provided
5. Wait for DNS propagation (can take up to 48 hours)

## Step 5: Automatic Updates

Now whenever you push changes to GitHub:

```cmd
git add .
git commit -m "Update portfolio"
git push
```

Vercel will automatically rebuild and redeploy your site!

## Troubleshooting

### Build fails on Vercel
- Check the build logs on Vercel dashboard
- Make sure all dependencies are in `package.json`
- Try building locally first: `npm run build`

### Images not showing
- Make sure images are in `public/images/` folder
- Check paths in `portfolioData.ts` start with `/images/`
- Example: `/images/profile.jpg` (not `./images/profile.jpg`)

### Need help?
- Vercel Docs: https://vercel.com/docs
- Deployment Guide: See `docs/DEPLOYMENT.md`

---

**Your portfolio will be live at:** `https://your-project-name.vercel.app`

Share it with the world! 🚀
