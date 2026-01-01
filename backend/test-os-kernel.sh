#!/bin/bash

# Meta OS Kernel Test Script
# Tests the new unified /v1/os/execute endpoint

BASE_URL="http://localhost:3001/v1"
EMAIL="test@metaos.com"
PASSWORD="testpass123"

echo "=== Meta OS Kernel Test ==="
echo ""

# Step 1: Login and get token
echo "1. Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")

TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.token' 2>/dev/null)

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo "❌ Login failed. Response:"
  echo $LOGIN_RESPONSE | jq '.' 2>/dev/null || echo $LOGIN_RESPONSE
  exit 1
fi

echo "✅ Logged in successfully"
echo "Token: ${TOKEN:0:20}..."
echo ""

# Step 2: Test OS Kernel with various commands
echo "2. Testing OS Kernel Commands..."
echo ""

# Test 1: Check battery
echo "Test 1: 'What's my battery level?'"
curl -s -X POST "$BASE_URL/os/execute" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"input":"What is my battery level?"}' | jq '.'
echo ""

# Test 2: Control WiFi
echo "Test 2: 'Turn on WiFi'"
curl -s -X POST "$BASE_URL/os/execute" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"input":"Turn on WiFi"}' | jq '.'
echo ""

# Test 3: Launch app
echo "Test 3: 'Open WhatsApp'"
curl -s -X POST "$BASE_URL/os/execute" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"input":"Open WhatsApp"}' | jq '.'
echo ""

# Test 4: Get system status
echo "Test 4: 'Show me all system info'"
curl -s -X POST "$BASE_URL/os/execute" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"input":"Show me all system information"}' | jq '.'
echo ""

# Test 5: Conversational query
echo "Test 5: 'Hey, how are you?'"
curl -s -X POST "$BASE_URL/os/execute" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"input":"Hey, how are you?"}' | jq '.'
echo ""

echo "=== Test Complete ==="
