# Publishing to GitHub Pages

Follow these steps to publish your portfolio website to GitHub Pages:

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `yiran-portfolio` or `portfolio-website`
3. Make it public (required for free GitHub Pages)
4. Don't initialize with README, .gitignore, or license (since you already have files)

## Step 2: Upload Your Files

You have several options to upload your files:

### Option A: Using Git (Recommended)
```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Option B: Using GitHub Web Interface
1. Download all files from this Replit project
2. Go to your GitHub repository
3. Click "uploading an existing file"
4. Drag and drop all the files

## Step 3: Build for GitHub Pages

In your local environment or Replit, run:
```bash
node build-github-pages.js
```

This will create a `docs` folder with the static version of your website.

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/docs" folder
6. Click "Save"

## Step 5: Access Your Website

After a few minutes, your website will be available at:
`https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## Important Notes

- The static version uses direct PDF links instead of API endpoints
- The chatbot will work exactly as before
- Your photos and assets are included automatically
- The website is fully responsive and professional

## Troubleshooting

If you encounter issues:
1. Make sure the repository is public
2. Check that the `docs` folder contains an `index.html` file
3. Wait 5-10 minutes for GitHub Pages to update
4. Check the Pages settings are correctly configured

## Future Updates

To update your website:
1. Make changes to your files
2. Run `node build-github-pages.js` again
3. Commit and push the updated `docs` folder to GitHub
4. GitHub Pages will automatically update your live site

Your portfolio website will be professional, fast, and accessible worldwide!