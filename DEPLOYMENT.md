# Deployment Guide

This document explains how to deploy the Repo Protector interactive demo to GitHub Pages.

## Automatic Deployment (Recommended)

The repository includes a GitHub Actions workflow that automatically deploys to GitHub Pages when changes are merged to the `main` branch.

### Setup Steps

1. **Enable GitHub Pages in Repository Settings**
   - Go to your repository on GitHub
   - Navigate to **Settings** > **Pages**
   - Under "Build and deployment" section:
     - Source: Select **GitHub Actions**
   - Save the settings

2. **Merge Changes to Main Branch**
   - Once your PR is merged to `main`, the workflow will automatically trigger
   - The workflow will:
     - Install dependencies
     - Build the project
     - Deploy to GitHub Pages
   - Check the **Actions** tab to monitor deployment progress

3. **Access Your Site**
   - After successful deployment (usually 2-5 minutes)
   - Visit: `https://[username].github.io/repo-protector/`
   - For this repo: https://pappater.github.io/repo-protector/

### Workflow File

The deployment workflow is located at `.github/workflows/deploy.yml` and includes:
- Node.js setup
- Dependency installation
- Build process
- Artifact upload
- Deployment to GitHub Pages

## Manual Deployment (Alternative)

If you prefer to deploy manually from your local terminal:

### Prerequisites

- Git repository with push access
- Node.js and npm installed
- Build directory exists (`npm run build`)

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build the Project**
   ```bash
   npm run build
   ```

3. **Run Deployment Script**
   ```bash
   npm run deploy
   # or
   ./deploy.sh
   ```

The script will:
- Create an orphan `gh-pages` branch
- Copy built files to the branch root
- Commit and push to GitHub
- Return to your original branch

### Manual Deployment Script

The `deploy.sh` script handles the entire manual deployment process:
- Creates a clean `gh-pages` branch
- Copies all files from `build/` directory
- Commits with timestamp
- Force pushes to remote
- Cleans up and returns to original branch

## Build Process

The build process is defined in `package.json`:

```json
"scripts": {
  "build": "npm run build:copy",
  "build:copy": "mkdir -p build && cp -r docs/* build/ && cp index.html build/ && cp styles.css build/ && cp script.js build/"
}
```

This copies:
- `index.html` - Main HTML file
- `styles.css` - Stylesheet
- `script.js` - Interactive functionality
- `docs/*` - Documentation files

## Testing Locally

Before deploying, test the site locally:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Serve locally:**
   ```bash
   cd build
   python3 -m http.server 8080
   ```

3. **Open in browser:**
   - Navigate to `http://localhost:8080`
   - Test all interactive features
   - Verify all links work
   - Check responsive design

## Troubleshooting

### Deployment Fails

1. **Check GitHub Actions logs**
   - Go to **Actions** tab in GitHub
   - Click on the failed workflow
   - Review error messages

2. **Common Issues:**
   - **Permissions error:** Ensure GitHub Pages is enabled and set to "GitHub Actions" source
   - **Build error:** Run `npm run build` locally to check for errors
   - **Missing files:** Verify all required files are in the repository

### Manual Deployment Fails

1. **Authentication errors:**
   - Ensure you have push access to the repository
   - Check your Git credentials
   - Use SSH instead of HTTPS if needed

2. **Build errors:**
   - Run `npm install` to ensure dependencies are installed
   - Check Node.js version compatibility
   - Verify build directory exists and has correct files

### Site Not Updating

1. **Wait a few minutes** - GitHub Pages can take 2-10 minutes to update
2. **Clear browser cache** - Force refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac)
3. **Check deployment status** - Go to **Actions** tab to see if deployment succeeded
4. **Verify gh-pages branch** - Check that the `gh-pages` branch exists and has recent commits

## Post-Deployment Verification

After deployment, verify:

1. ✅ **Site loads correctly** - Visit the GitHub Pages URL
2. ✅ **Interactive demo works** - Test the code checker
3. ✅ **All sections visible** - Scroll through entire page
4. ✅ **Links work** - Click all external resource links
5. ✅ **Responsive design** - Test on mobile/tablet views
6. ✅ **No console errors** - Open browser DevTools and check console

## Updating the Site

To update the deployed site:

1. Make changes to source files (`index.html`, `styles.css`, `script.js`)
2. Test locally
3. Commit and push to your branch
4. Create/update PR
5. Merge to `main`
6. GitHub Actions will automatically deploy

## Best Practices

- ✅ Always test locally before deploying
- ✅ Use descriptive commit messages
- ✅ Keep the build directory in `.gitignore`
- ✅ Monitor GitHub Actions for deployment status
- ✅ Verify the live site after each deployment
- ✅ Use PR reviews before merging to `main`

## Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Deploying to GitHub Pages with GitHub Actions](https://github.com/actions/deploy-pages)
