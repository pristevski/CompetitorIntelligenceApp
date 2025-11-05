#!/bin/bash

# Activate virtual environment if it exists
if [ -d "venv" ]; then
    source venv/bin/activate
fi

# Run the FastAPI backend
echo "Starting Competitor Intelligence API..."
python -m backend.main
