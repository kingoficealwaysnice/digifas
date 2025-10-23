# Git Setup and Push Instructions

Follow these steps to push the DigiFAS project to your GitHub repository:

## Step 1: Initialize Git Repository

Open Terminal and navigate to the project directory:
```bash
cd /Users/abc/Downloads/3uToolsDownloads/WORK
```

Initialize a new git repository:
```bash
git init
```

## Step 2: Add Files and Commit

Add all files to the repository:
```bash
git add .
```

Set your git configuration (if not already set):
```bash
git config --global user.email "your_email@example.com"
git config --global user.name "Your Name"
```

Create the initial commit:
```bash
git commit -m "Initial commit: DigiFAS - Digital Formative Assessment System"
```

## Step 3: Connect to GitHub Repository

Add the remote origin:
```bash
git remote add origin https://github.com/kingoficealwaysnice/digifas.git
```

Set the main branch:
```bash
git branch -M main
```

## Step 4: Push to GitHub

Push the code to your GitHub repository:
```bash
git push -u origin main
```

## Troubleshooting

If you encounter any issues:

1. **Authentication problems**: Use GitHub CLI or create a personal access token
2. **Repository doesn't exist**: Make sure you've created the repository on GitHub first
3. **Permission denied**: Ensure you have write access to the repository

## Alternative Method: Using GitHub CLI

If you have GitHub CLI installed:

1. Install GitHub CLI (if not already installed):
   ```bash
   # On macOS
   brew install gh
   
   # On Windows
   winget install GitHub.cli
   
   # On Linux (Ubuntu/Debian)
   sudo apt install gh
   ```

2. Authenticate with GitHub:
   ```bash
   gh auth login
   ```

3. Create and push to repository:
   ```bash
   gh repo create kingoficealwaysnice/digifas --private --push
   ```

## Verification

After pushing, you can verify the upload by visiting:
https://github.com/kingoficealwaysnice/digifas

You should see all the project files including:
- Source code in `src/` directory
- README.md
- LICENSE
- package.json
- Vite configuration
- Public assets