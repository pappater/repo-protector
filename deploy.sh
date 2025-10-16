#!/bin/bash
# Manual deployment script for GitHub Pages
# This script deploys the build directory to the gh-pages branch

set -e

echo "🏗️  Building the project..."
npm run build

echo "📦 Preparing deployment..."

# Save current branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

# Check if gh-pages branch exists
if git show-ref --verify --quiet refs/heads/gh-pages; then
    echo "✓ gh-pages branch exists"
    git branch -D gh-pages
fi

# Create a new gh-pages branch
echo "🌿 Creating gh-pages branch..."
git checkout --orphan gh-pages

# Remove all files
echo "🧹 Cleaning up..."
git rm -rf . > /dev/null 2>&1 || true

# Copy build files
echo "📋 Copying build files..."
cp -r build/* .

# Add and commit
echo "💾 Committing changes..."
git add .
git commit -m "Deploy to GitHub Pages - $(date +'%Y-%m-%d %H:%M:%S')"

# Push to remote
echo "🚀 Pushing to gh-pages branch..."
git push -f origin gh-pages

# Return to original branch
echo "🔄 Returning to $CURRENT_BRANCH..."
git checkout $CURRENT_BRANCH

# Clean up
git branch -D gh-pages

echo "✅ Deployment complete!"
echo "🌐 Your site should be available at: https://pappater.github.io/repo-protector/"
echo "⏱️  Note: It may take a few minutes for changes to appear."
