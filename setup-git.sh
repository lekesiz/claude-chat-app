#!/bin/bash

# Navigate to claude-chat-app directory
cd /Users/mikail/Desktop/claude-chat-app

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Claude Chat App"

# Add remote repository
git remote add origin https://github.com/lekesiz/claude-chat-app.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main

echo "Git setup completed!"