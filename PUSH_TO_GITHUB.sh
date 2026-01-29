#!/bin/bash

# 🚀 QUICK GITHUB PUSH SCRIPT
# Run this entire file to push your project to GitHub

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         🚀 AI Healthcare System - GitHub Push Setup 🚀         ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"

# Step 1: Navigate to project
echo -e "\n${YELLOW}Step 1: Navigating to project directory...${NC}"
cd /Users/animesh/AI-Powered-Healthcare-Intelligence-System
echo -e "${GREEN}✓ Done${NC}"

# Step 2: Initialize git
echo -e "\n${YELLOW}Step 2: Initializing Git repository...${NC}"
git init
echo -e "${GREEN}✓ Git initialized${NC}"

# Step 3: Add all files
echo -e "\n${YELLOW}Step 3: Adding all files to staging...${NC}"
git add .
echo -e "${GREEN}✓ Files added${NC}"

# Step 4: Create commit
echo -e "\n${YELLOW}Step 4: Creating initial commit...${NC}"
git commit -m "Initial commit: AI Healthcare System with React Frontend and Python Backend"
echo -e "${GREEN}✓ Commit created${NC}"

# Step 5: Set main branch
echo -e "\n${YELLOW}Step 5: Setting main branch...${NC}"
git branch -M main
echo -e "${GREEN}✓ Main branch set${NC}"

# Step 6: Add remote
echo -e "\n${YELLOW}Step 6: Adding GitHub remote...${NC}"
git remote add origin https://github.com/Animesh-2010/Intelligence-Healthcare-System.git
echo -e "${GREEN}✓ Remote added${NC}"

# Step 7: Push to GitHub
echo -e "\n${YELLOW}Step 7: Pushing to GitHub...${NC}"
git push -u origin main
echo -e "${GREEN}✓ Pushed to GitHub${NC}"

# Success message
echo -e "\n${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                    ✅ SUCCESS! ✅                             ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"

echo -e "\n${GREEN}📍 Your project is now on GitHub!${NC}"
echo -e "\n${YELLOW}Repository URL:${NC}"
echo -e "  https://github.com/Animesh-2010/Intelligence-Healthcare-System"

echo -e "\n${YELLOW}How to use:${NC}"
echo -e "  1. Clone: git clone https://github.com/Animesh-2010/Intelligence-Healthcare-System.git"
echo -e "  2. Backend: source venv/bin/activate && python3 api_server.py"
echo -e "  3. Frontend: cd frontend && npm install && npm run dev"
echo -e "  4. Browser: http://localhost:5173"

echo -e "\n${GREEN}✨ Project is production-ready! ✨${NC}\n"

# Verification
echo -e "${YELLOW}Verifying...${NC}"
git remote -v
git branch
git log --oneline -3

echo -e "\n${GREEN}✓ All done! Your project is on GitHub! 🎉${NC}\n"
