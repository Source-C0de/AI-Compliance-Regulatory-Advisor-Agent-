#!/bin/bash
# Startup script for GreenLab AI Compliance Advisor Backend

echo "🚀 Starting GreenLab AI Compliance Advisor API Server"
echo "======================================================"

# Check if uvicorn is available
if ! command -v uvicorn &> /dev/null; then
    echo "Installing uvicorn..."
    pip install uvicorn[standard] -q
fi

# Start the server
echo "📡 Starting FastAPI server on port 8000..."
uvicorn main:app \
    --host 0.0.0.0 \
    --port 8000 \
    --workers 1 \
    --log-level info \
    --access-log \
    --use-colors
