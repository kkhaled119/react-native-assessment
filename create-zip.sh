#!/bin/bash

# Script to create a clean zip file of the project
# Excludes node_modules, build files, and other unnecessary files

ZIP_NAME="assessment-$(date +%Y%m%d-%H%M%S).zip"
PROJECT_DIR=$(pwd)
TEMP_DIR=$(mktemp -d)

echo "Creating clean zip file: $ZIP_NAME"
echo "Temporary directory: $TEMP_DIR"

# Copy project to temp directory
echo "Copying project files..."
rsync -av --progress \
  --exclude='node_modules' \
  --exclude='ios/Pods' \
  --exclude='ios/build' \
  --exclude='android/build' \
  --exclude='android/.gradle' \
  --exclude='android/app/build' \
  --exclude='vendor/bundle' \
  --exclude='.git' \
  --exclude='.DS_Store' \
  --exclude='*.log' \
  --exclude='coverage' \
  --exclude='.metro-health-check*' \
  --exclude='.idea' \
  --exclude='.vscode' \
  --exclude='*.apk' \
  --exclude='*.aab' \
  "$PROJECT_DIR/" "$TEMP_DIR/assessment/"

# Create zip file
echo "Creating zip file..."
cd "$TEMP_DIR"
zip -r "$PROJECT_DIR/$ZIP_NAME" assessment/ -q

# Cleanup
rm -rf "$TEMP_DIR"

echo "✅ Done! Zip file created: $ZIP_NAME"
echo "📦 File size: $(du -h "$PROJECT_DIR/$ZIP_NAME" | cut -f1)"

