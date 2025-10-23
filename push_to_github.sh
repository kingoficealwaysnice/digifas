#!/bin/bash

# Script to push DigiFAS project to GitHub repository
echo "🚀 Starting DigiFAS GitHub deployment..."

# Navigate to project directory
cd /Users/abc/Downloads/3uToolsDownloads/WORK

# Check if git is installed
if ! command -v git &> /dev/null
then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

echo "✅ Git is installed"

# Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
    echo "🔧 Initializing git repository..."
    git init
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "➕ Adding all files to git..."
git add .

# Set git configuration
echo "👤 Setting git configuration..."
git config user.email "khushal@example.com"
git config user.name "Khushal"

# Create commit
echo "📝 Creating commit..."
git commit -m "Initial commit: DigiFAS - Digital Formative Assessment System for NEP-2020"

# Add remote origin
echo "🔗 Adding remote repository..."
git remote add origin https://github.com/kingoficealwaysnice/digifas.git 2>/dev/null || git remote set-url origin https://github.com/kingoficealwaysnice/digifas.git

# Set main branch
echo "🌿 Setting main branch..."
git branch -M main

# Push to GitHub
echo "📤 Pushing to GitHub repository..."
git push -u origin main

# Check if push was successful
if [ $? -eq 0 ]; then
    echo "🎉 Successfully pushed DigiFAS project to GitHub!"
    echo "🔗 Repository URL: https://github.com/kingoficealwaysnice/digifas"
else
    echo "❌ Failed to push to GitHub. Please check your internet connection and repository permissions."
    echo "💡 Troubleshooting tips:"
    echo "   1. Make sure you have write access to the repository"
    echo "   2. Check if the repository exists on GitHub"
    echo "   3. Verify your internet connection"
    echo "   4. Try authenticating with GitHub CLI or personal access token"
fi