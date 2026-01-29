#!/bin/bash
# FRONTEND SETUP VERIFICATION SCRIPT
# Run this to verify everything is set up correctly

echo "🔍 Verifying Frontend Setup..."
echo "=================================================="

# Check if frontend directory exists
if [ -d "frontend" ]; then
    echo "✅ Frontend directory exists"
else
    echo "❌ Frontend directory not found"
    exit 1
fi

# Check key files
FILES=(
    "frontend/package.json"
    "frontend/src/App.tsx"
    "frontend/src/main.tsx"
    "frontend/src/index.css"
    "frontend/index.html"
    "frontend/tsconfig.json"
    "frontend/vite.config.ts"
    "frontend/tailwind.config.js"
    "frontend/.env.example"
    "frontend/Dockerfile"
    "frontend/README.md"
)

echo ""
echo "📁 Checking files..."
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - MISSING"
    fi
done

# Check src subdirectories
echo ""
echo "📂 Checking src structure..."
DIRS=(
    "frontend/src/components"
    "frontend/src/pages"
    "frontend/src/services"
)

for dir in "${DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo "  ✅ $dir"
        ls "$dir" | sed 's/^/     ├ /'
    else
        echo "  ❌ $dir - MISSING"
    fi
done

# Check documentation
echo ""
echo "📚 Checking documentation..."
DOCS=(
    "DOCUMENTATION_INDEX.md"
    "README_FRONTEND.md"
    "FRONTEND_QUICK_START.md"
    "FRONTEND_INTEGRATION_GUIDE.md"
    "CREATE_BACKEND_API.md"
    "FRONTEND_COMPLETE.md"
    "PROJECT_STRUCTURE.md"
    "TROUBLESHOOTING.md"
)

for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "  ✅ $doc"
    else
        echo "  ❌ $doc - MISSING"
    fi
done

echo ""
echo "=================================================="
echo "✨ Frontend setup verification complete!"
echo ""
echo "📖 Next steps:"
echo "   1. cd frontend"
echo "   2. npm install"
echo "   3. npm run dev"
echo ""
echo "📚 For detailed setup, read: DOCUMENTATION_INDEX.md"
echo "=================================================="
