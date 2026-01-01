#!/bin/bash

# METAOS AI Chat Test Script
echo "🤖 Testing METAOS AI Chat Integration"
echo "======================================"
echo ""

# Create user
echo "1️⃣  Creating test user..."
SIGNUP_RESPONSE=$(curl -s -X POST http://localhost:3001/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"ai-test@metaos.com","password":"password123","name":"AI Tester"}')

echo "$SIGNUP_RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$SIGNUP_RESPONSE"
echo ""

# Login
echo "2️⃣  Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ai-test@metaos.com","password":"password123"}')

TOKEN=$(echo "$LOGIN_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin).get('token', ''))" 2>/dev/null)

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed. Response:"
  echo "$LOGIN_RESPONSE"
  exit 1
fi

echo "✅ Token received: ${TOKEN:0:20}..."
echo ""

# Test Chat
echo "3️⃣  Testing AI Chat..."
CHAT_RESPONSE=$(curl -s -X POST http://localhost:3001/v1/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello! What can you help me with?",
    "session_id": "test-session"
  }')

echo "$CHAT_RESPONSE" | python3 -m json.tool
echo ""

# Test System Status
echo "4️⃣  Testing System Status..."
STATUS_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/v1/system/status)

echo "$STATUS_RESPONSE" | python3 -m json.tool
echo ""

# Test System Command
echo "5️⃣  Testing System Command (Open WhatsApp)..."
CMD_RESPONSE=$(curl -s -X POST http://localhost:3001/v1/system/command \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"command": "open whatsapp"}')

echo "$CMD_RESPONSE" | python3 -m json.tool
echo ""

# Get Chat History
echo "6️⃣  Getting Chat History..."
HISTORY_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/v1/chat/history/test-session)

echo "$HISTORY_RESPONSE" | python3 -m json.tool
echo ""

echo "✅ All tests complete!"
echo ""
echo "📚 Next steps:"
echo "   - Build frontend chat interface"
echo "   - Add voice input"
echo "   - Connect to your agent system"
