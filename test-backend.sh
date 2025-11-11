#!/bin/bash

echo "🔍 Testing WorkLoom Backend Connection..."
echo ""

# Test if backend is running
echo "1. Checking if backend is running..."
if curl -s http://localhost:8000/api/ > /dev/null; then
    echo "✅ Backend is running at http://localhost:8000"
else
    echo "❌ Backend is NOT running!"
    echo "   Start it with: python manage.py runserver"
    exit 1
fi

echo ""
echo "2. Testing API endpoints..."

# Test registration endpoint
echo "   - Testing /api/users/register/ endpoint..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/users/register/ | grep -q "405\|400\|200" && echo "     ✅ Registration endpoint accessible" || echo "     ❌ Registration endpoint not found"

# Test login endpoint  
echo "   - Testing /api/users/login/ endpoint..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/users/login/ | grep -q "405\|400\|200" && echo "     ✅ Login endpoint accessible" || echo "     ❌ Login endpoint not found"

# Test projects endpoint
echo "   - Testing /api/projects/projects/ endpoint..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/projects/projects/ | grep -q "401\|200" && echo "     ✅ Projects endpoint accessible" || echo "     ❌ Projects endpoint not found"

# Test tasks endpoint
echo "   - Testing /api/tasks/tasks/ endpoint..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/tasks/tasks/ | grep -q "401\|200" && echo "     ✅ Tasks endpoint accessible" || echo "     ❌ Tasks endpoint not found"

echo ""
echo "3. Checking CORS configuration..."
CORS_HEADER=$(curl -s -I -H "Origin: http://localhost:3000" http://localhost:8000/api/ | grep -i "access-control-allow-origin")
if [ ! -z "$CORS_HEADER" ]; then
    echo "   ✅ CORS is configured"
else
    echo "   ⚠️  CORS might not be configured properly"
    echo "      Make sure CORS_ALLOWED_ORIGINS includes http://localhost:3000"
fi

echo ""
echo "✅ Backend test complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Make sure backend is running: python manage.py runserver"
echo "   2. Make sure frontend is running: pnpm run dev"
echo "   3. Visit http://localhost:3000/signup to create an account"
echo "   4. Or visit http://localhost:3000/login to sign in"
