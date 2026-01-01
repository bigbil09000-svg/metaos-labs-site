#!/bin/bash

# METAOS AI Chat Setup Script
# Run this from the backend directory

set -e

echo "🤖 METAOS AI Chat Setup"
echo "======================="
echo ""

# Check if we're in the backend directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the backend directory"
    echo "   cd backend && ./setup-ai.sh"
    exit 1
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Add your DeepSeek API key to .env"
    echo "   Get your key from: https://platform.deepseek.com/"
    echo "   Then add this line to .env:"
    echo "   DEEPSEEK_API_KEY=your-api-key-here"
    echo ""
    read -p "Press Enter after you've added your API key..."
fi

# Check if DEEPSEEK_API_KEY is set
if ! grep -q "DEEPSEEK_API_KEY=" .env || grep -q "DEEPSEEK_API_KEY=your-deepseek-api-key-here" .env; then
    echo "⚠️  Warning: DEEPSEEK_API_KEY not configured in .env"
    echo "   Get your key from: https://platform.deepseek.com/"
    echo ""
    read -p "Do you want to continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
pnpm prisma:generate

# Run migrations
echo "🗄️  Running database migrations..."
pnpm prisma:migrate dev --name add_chat_messages

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Next steps:"
echo "   1. Start the backend: pnpm start:dev"
echo "   2. Test the chat API (see QUICKSTART_AI.md)"
echo "   3. Build your frontend chat interface"
echo ""
echo "📚 Documentation:"
echo "   - AI_CHAT_SETUP.md - Full setup guide"
echo "   - QUICKSTART_AI.md - Quick start commands"
echo "   - QUICK_REFERENCE.md - API endpoints"
echo ""
