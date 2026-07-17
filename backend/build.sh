#!/usr/bin/env bash
# Build script for Render.com deployment
# This runs once at deploy time

set -o errexit   # Exit on any error

# Install all Python dependencies
pip install -r requirements.txt

# Collect static files (WhiteNoise serves them)
python manage.py collectstatic --no-input

# Apply database migrations
python manage.py migrate
