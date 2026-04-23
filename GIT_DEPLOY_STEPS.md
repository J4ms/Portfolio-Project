# Git Deploy Steps - Copy and Paste These Commands

Open **Command Prompt** and run these commands **one by one**:

## Step 1: Navigate to your project
```cmd
cd C:\code\portfolio-website
```

## Step 2: Initialize Git (if not done already)
```cmd
git init
```

## Step 3: Add all files
```cmd
git add .
```

## Step 4: Commit your changes
```cmd
git commit -m "Initial commit - Portfolio website"
```

## Step 5: Rename branch to main
```cmd
git branch -M main
```

## Step 6: Add your GitHub repository
```cmd
git remote add origin https://github.com/J4ms/Portfolio-Project.git
```

**If you get an error saying "remote origin already exists", run this first:**
```cmd
git remote remove origin
git remote add origin https://github.com/J4ms/Portfolio-Project.git
```

## Step 7: Push to GitHub
```cmd
git push -u origin main
```

---

## If you get authentication errors:

GitHub no longer accepts passwords. You need to use a **Personal Access Token**:

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name like "Portfolio Deploy"
4. Check the "repo" checkbox
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. When Git asks for password, paste the token instead

---

## After successful push:

Your code is now on GitHub! Now deploy to Vercel:

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Select "Portfolio-Project" repository
5. Click "Deploy"

Done! 🚀
