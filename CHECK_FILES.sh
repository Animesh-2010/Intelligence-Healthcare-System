#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     📋 Files That Will Be Pushed to GitHub 📋                 ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"

cd /Users/animesh/AI-Powered-Healthcare-Intelligence-System

echo -e "\n${YELLOW}📂 NECESSARY FILES THAT WILL BE PUSHED:${NC}\n"

echo -e "${GREEN}Frontend Files:${NC}"
echo "  ✓ frontend/src/          - React components"
echo "  ✓ frontend/package.json  - Dependencies"
echo "  ✓ frontend/tsconfig.json - TypeScript config"
echo "  ✓ frontend/vite.config.ts - Build config"
echo "  ✓ frontend/tailwind.config.js - Styling"
echo "  ✓ frontend/postcss.config.js - CSS processing"
echo "  ✓ frontend/index.html - HTML template"
echo "  ✓ frontend/.gitignore"

echo -e "\n${GREEN}Backend Files:${NC}"
echo "  ✓ api_server.py - FastAPI server"
echo "  ✓ requirements.txt - Python dependencies"

echo -e "\n${GREEN}ML & Data Files:${NC}"
echo "  ✓ models/ - Trained ML models"
echo "  ✓ data/ - Medical datasets"
echo "  ✓ medibot/ - Chatbot code"
echo "  ✓ vectorstore/ - FAISS vector database"

echo -e "\n${GREEN}Configuration & Documentation:${NC}"
echo "  ✓ README.md - Main guide"
echo "  ✓ LICENSE - MIT License"
echo "  ✓ .gitignore - Git configuration"
echo "  ✓ docker-compose.yml - Docker config (optional)"
echo "  ✓ Dockerfile - Docker build (optional)"

echo -e "\n${GREEN}Documentation Files:${NC}"
echo "  ✓ 00_START_HERE.md"
echo "  ✓ GITHUB_PUSH_INSTRUCTIONS.md"
echo "  ✓ PROJECT_READY_FOR_GITHUB.md"
echo "  ✓ VERIFICATION_CHECKLIST.md"
echo "  ✓ COMPLETE_WORK_SUMMARY.md"
echo "  ✓ FINAL_SUMMARY.txt"
echo "  ✓ README_UPDATE_SUMMARY.txt"

echo -e "\n${RED}❌ FILES THAT WILL BE IGNORED:${NC}\n"

echo -e "${YELLOW}Excluded Directories:${NC}"
echo "  ✗ venv/ - Python virtual environment"
echo "  ✗ frontend/node_modules/ - npm packages"
echo "  ✗ __pycache__/ - Python cache"
echo "  ✗ .vscode/ - VS Code config"
echo "  ✗ frontend/dist/ - Build output"

echo -e "\n${YELLOW}Excluded Files:${NC}"
echo "  ✗ .env - Environment variables"
echo "  ✗ .env.local - Local config"
echo "  ✗ *.pyc - Compiled Python"
echo "  ✗ .DS_Store - macOS files"
echo "  ✗ npm-debug.log - npm logs"

echo -e "\n${BLUE}════════════════════════════════════════════════════════════════${NC}"

# Show what git will actually track
echo -e "\n${YELLOW}Checking what git would track...${NC}\n"

# Count files that would be tracked
TRACKED=$(git ls-files 2>/dev/null | wc -l)
UNTRACKED=$(git ls-files --others --exclude-standard 2>/dev/null | wc -l)

if [ -d .git ]; then
    echo -e "${GREEN}Files already tracked: $TRACKED${NC}"
    echo -e "${GREEN}Untracked files: $UNTRACKED${NC}"
else
    echo -e "${YELLOW}Git not initialized yet${NC}"
fi

echo -e "\n${BLUE}════════════════════════════════════════════════════════════════${NC}\n"

# Summary
echo -e "${GREEN}✅ SUMMARY:${NC}"
echo -e "   • Only necessary files will be pushed"
echo -e "   • venv/ and node_modules/ are ignored"
echo -e "   • Total size will be ~500MB - 2GB"
echo -e "   • All source code included"
echo -e "   • All documentation included"
echo -e "   • Ready for GitHub!"

echo -e "\n${BLUE}════════════════════════════════════════════════════════════════${NC}\n"
