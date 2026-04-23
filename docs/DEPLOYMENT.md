# Deployment Guide

This guide will help you deploy your portfolio website to various hosting platforms.

## Prerequisites

Before deploying, ensure:
1. All personal information is updated in `src/data/portfolioData.ts`
2. Images are added to `public/images/` directories
3. Resume PDF is placed in `public/resume.pdf`
4. SEO meta tags are updated in `index.html`
5. The project builds successfully: `npm run build`

## Deployment Options

### 1. Vercel (Recommended) ⚡

Vercel offers the best performance and easiest deployment for React applications.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

#### Environment Variables:
No environment variables needed for basic deployment.

---

### 2. Netlify 🌐

Netlify is another excellent option with great features.

#### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - Go to Site Settings → Domain management
   - Add custom domain
   - Update DNS records

#### netlify.toml Configuration:
Create `netlify.toml` in project root:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. GitHub Pages 📄

Free hosting directly from your GitHub repository.

#### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   Add base path:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Save

Your site will be available at: `https://username.github.io/repo-name/`

---

### 4. Custom Server (VPS/Cloud) 🖥️

Deploy to your own server using Nginx or Apache.

#### Steps:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload dist folder**
   Upload the `dist` folder to your server:
   ```bash
   scp -r dist/* user@server:/var/www/portfolio
   ```

3. **Configure Nginx**
   Create `/etc/nginx/sites-available/portfolio`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/portfolio;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Gzip compression
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
   }
   ```

4. **Enable site and restart Nginx**
   ```bash
   sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

5. **SSL Certificate (Recommended)**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Post-Deployment Checklist

After deploying, verify:

- [ ] All pages load correctly
- [ ] Navigation works smoothly
- [ ] Theme toggle persists across page reloads
- [ ] All images load properly
- [ ] Resume download works
- [ ] Contact form submits (if backend configured)
- [ ] Social links open correctly
- [ ] Site is responsive on mobile devices
- [ ] SEO meta tags are correct (check with view-source)
- [ ] Site loads quickly (test with Lighthouse)

## Performance Testing

Test your deployed site:

1. **Google Lighthouse**
   - Open DevTools → Lighthouse
   - Run audit for Performance, Accessibility, SEO
   - Target: 90+ scores

2. **PageSpeed Insights**
   - Visit [pagespeed.web.dev](https://pagespeed.web.dev)
   - Enter your URL
   - Check both mobile and desktop scores

3. **GTmetrix**
   - Visit [gtmetrix.com](https://gtmetrix.com)
   - Analyze your site
   - Check load time and performance grade

## Troubleshooting

### Images not loading
- Check image paths in `portfolioData.ts`
- Ensure images exist in `public/images/`
- Verify image file names match exactly

### 404 on page refresh
- Configure server redirects (see platform-specific guides above)
- For Netlify: Add `netlify.toml` with redirects
- For Vercel: Add `vercel.json` with rewrites

### Theme not persisting
- Check browser localStorage is enabled
- Verify ThemeContext is properly wrapped around App

### Build fails
- Run `npm run build` locally to see errors
- Check TypeScript errors: `npx tsc --noEmit`
- Verify all dependencies are installed

## Continuous Deployment

### Automatic Deployments

Both Vercel and Netlify support automatic deployments:

1. **Push to main branch** → Automatic production deployment
2. **Push to other branches** → Preview deployments
3. **Pull requests** → Preview deployments with unique URLs

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Custom Domain Setup

### DNS Configuration

For most providers, add these DNS records:

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Netlify:**
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site.netlify.app
```

### SSL Certificate

Both Vercel and Netlify provide free SSL certificates automatically.

For custom servers, use Let's Encrypt:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Support

If you encounter issues:
1. Check the platform's documentation
2. Review build logs for errors
3. Test locally with `npm run build && npm run preview`
4. Ensure all dependencies are up to date

---

Happy deploying! 🚀
