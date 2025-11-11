#!/bin/bash

echo "🚀 Starting WorkLoom Backend..."
echo ""

cd /home/meareg/Desktop/WorkLoom

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found!"
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Check if dependencies are installed
if ! python -c "import django" 2>/dev/null; then
    echo "📦 Installing dependencies..."
    pip install -r requirements.txt
fi

# Run migrations if needed
echo "🔄 Checking migrations..."
python manage.py migrate --check 2>/dev/null || {
    echo "Running migrations..."
    python manage.py migrate
}

echo ""
echo "✅ Starting Django server..."
echo "   Backend will be available at: http://localhost:8000"
echo "   Admin panel at: http://localhost:8000/admin"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python manage.py runserver
