#!/bin/bash
# ============================================================
#  Crave Roulette — GitHub Push Script
#  Run this script from inside the crave-roulette folder
# ============================================================
set -e

REPO_NAME="crave-roulette"
GITHUB_USERNAME="naziashakil27"

echo ""
echo "🎰 Crave Roulette — GitHub Push"
echo "================================"
echo ""

# Check if GitHub CLI is installed
if command -v gh &> /dev/null; then
  echo "✅ GitHub CLI detected — using gh to create repo..."
  gh repo create "$REPO_NAME" \
    --public \
    --description "🎰 Spin-the-wheel food decision app. Add restaurants, spin, let fate choose!" \
    --source=. \
    --remote=origin \
    --push
  echo ""
  echo "✅ Pushed! View at: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
else
  echo "⚠️  GitHub CLI not found. Using manual git push..."
  echo ""
  echo "Step 1: Create the repo on GitHub first:"
  echo "  👉 https://github.com/new"
  echo "  - Name: $REPO_NAME"
  echo "  - Public"
  echo "  - DO NOT add README or .gitignore (we already have them)"
  echo ""
  read -p "Press Enter once you've created the repo on GitHub..."
  echo ""
  echo "Step 2: Pushing to GitHub..."
  git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
  git push -u origin main
  echo ""
  echo "✅ Done! View at: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
fi

echo ""
echo "🚀 Next step — deploy to Vercel (free, takes 1 min):"
echo "   npx vercel"
echo "   or visit https://vercel.com/new and import from GitHub"
echo ""
