# 🚀 Deploy Aasaan Nikah - Quick Guide

## Option 1: Deploy to Netlify (Recommended - Easiest)

### Step 1: Prepare for Deployment
```bash
# Install dependencies
npm install

# Build the project
npm run build
npm run export
```

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with GitHub, GitLab, or email
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `out` folder to Netlify
5. Your site will be live instantly!

**OR use Netlify CLI:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=out
```

## Option 2: Deploy to Vercel

### Step 1: Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## Option 3: GitHub + Auto Deploy

### Step 1: Push to GitHub
```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit - Aasaan Nikah"

# Create repository on GitHub and push
git remote add origin https://github.com/yourusername/aasaan-nikah.git
git push -u origin main
```

### Step 2: Connect to Netlify/Vercel
1. Go to Netlify/Vercel dashboard
2. Click "Import from Git"
3. Select your GitHub repository
4. Deploy settings will be auto-detected
5. Click "Deploy"

## 🎯 Quick Deploy Commands

### For Netlify:
```bash
npm install
npm run build
npm run export
# Then drag 'out' folder to netlify.com
```

### For Vercel:
```bash
npm install
npx vercel --prod
```

## 📱 Your Live URLs will be:
- **Netlify**: `https://your-site-name.netlify.app`
- **Vercel**: `https://your-project.vercel.app`

## 🔧 Custom Domain Setup (Optional)
1. Buy domain from Namecheap, GoDaddy, etc.
2. In Netlify/Vercel dashboard:
   - Go to Domain settings
   - Add custom domain
   - Update DNS records as instructed

## 🚨 Troubleshooting
- If build fails, run `npm install` first
- Make sure Node.js version is 16+ 
- Check that all files are in correct directories
- Ensure `out` folder exists after build

## ✅ Project is Ready!
All configuration files are set up:
- ✅ netlify.toml
- ✅ next.config.js  
- ✅ package.json
- ✅ All components and screens
- ✅ Responsive design
- ✅ SEO optimized