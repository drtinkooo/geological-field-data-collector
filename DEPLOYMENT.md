# Deployment Guide

This guide walks you through publishing your Geological Field Data Collector to GitHub and deploying it online.

## Prerequisites

- Git installed on your computer
- A GitHub account
- Your project files ready

## Step 1: Initialize Git Repository

If you haven't already initialized a git repository:

```bash
cd /path/to/geological-field-data-collector
git init
```

## Step 2: Add Files to Git

```bash
git add .
git commit -m "Initial commit: Add Geological Field Data Collector v1.0"
```

## Step 3: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `geological-field-data-collector` (or your preferred name)
   - **Description**: "Simple client-side web app for recording geological field observations"
   - **Public** or **Private**: Choose based on preference (Public for open source)
   - **Do NOT** initialize with README (you already have one)
5. Click "Create repository"

## Step 4: Connect Local Repository to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/yourusername/geological-field-data-collector.git
git branch -M main
git push -u origin main
```

Replace `yourusername` with your actual GitHub username.

## Step 5: Deploy to GitHub Pages

GitHub Pages lets you host static websites for free!

### Method 1: Using GitHub Settings (Recommended)

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click "Save"
6. Wait a few minutes for deployment
7. Your site will be live at: `https://yourusername.github.io/geological-field-data-collector/`

### Method 2: Using gh-pages Branch

```bash
# Create orphan branch for gh-pages
git checkout --orphan gh-pages
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages

# Switch back to main
git checkout main
```

Then follow Method 1 steps but select `gh-pages` branch instead.

## Step 6: Update README with Live Demo Link

After deployment, update your README.md:

```markdown
## Live Demo

Check out the live demo: [https://yourusername.github.io/geological-field-data-collector/](https://yourusername.github.io/geological-field-data-collector/)
```

Commit and push:

```bash
git add README.md
git commit -m "docs: Add live demo link to README"
git push
```

## Step 7: Update LICENSE

Don't forget to update the LICENSE file with your name:

```bash
# Edit LICENSE file and replace [Your Name] with your actual name
git add LICENSE
git commit -m "docs: Update LICENSE with author name"
git push
```

## Alternative Deployment Options

### Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up/Login
3. Drag and drop your project folder
4. Get instant deployment!

### Vercel

1. Go to [Vercel](https://vercel.com/)
2. Sign up/Login
3. Import your GitHub repository
4. Deploy with one click!

### Local Testing

Before deploying, test locally:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## Updating Your Deployment

After making changes:

```bash
git add .
git commit -m "Describe your changes"
git push
```

GitHub Pages will automatically rebuild (may take 1-2 minutes).

## Custom Domain (Optional)

Want to use your own domain like `geo-collector.com`?

1. Buy a domain from a registrar
2. In GitHub repo settings → Pages → Custom domain
3. Enter your domain
4. Update DNS records at your registrar:
   - Add CNAME record pointing to `yourusername.github.io`
5. Enable HTTPS (recommended)

## Troubleshooting

### Site not loading?
- Wait 5-10 minutes after first deployment
- Check Settings → Pages for deployment status
- Ensure `index.html` is in root directory

### Changes not showing?
- Clear browser cache (Ctrl+Shift+R)
- Wait a few minutes for GitHub Pages to rebuild
- Check commit was pushed: `git log`

### 404 Error?
- Verify branch and folder settings in GitHub Pages
- Ensure `index.html` exists in the specified folder

## Security Notes

- This app stores data in browser localStorage only
- No sensitive data should be collected
- All data stays on user's device
- No server-side processing or storage

## Support

If you encounter issues:
- Check [GitHub Pages documentation](https://docs.github.com/en/pages)
- Open an issue in your repository
- Review deployment logs in Actions tab

---

Congratulations! Your app is now live and accessible to anyone with the URL.
