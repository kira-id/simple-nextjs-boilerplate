#!/bin/bash

# Module file for jq installation functions

# Function to install jq if not available
install_jq() {
  echo "jq is not installed. Attempting to install jq..."
  
  # Detect OS and install jq
  if command -v apt-get &> /dev/null; then
    # Debian/Ubuntu
    sudo apt-get update && sudo apt-get install -y jq
  elif command -v yum &> /dev/null; then
    # CentOS/RHEL
    sudo yum install -y jq
  elif command -v brew &> /dev/null; then
    # macOS
    brew install jq
  elif command -v pacman &> /dev/null; then
    # Arch Linux
    sudo pacman -S jq
  else
    echo "Error: Unsupported OS. Please install jq manually:"
    echo "  - Ubuntu/Debian: sudo apt-get install jq"
    echo "  - CentOS/RHEL: sudo yum install jq"
    echo "  - macOS: brew install jq"
    echo "  - Arch Linux: sudo pacman -S jq"
    return 1
  fi
  
  # Verify installation
  if ! command -v jq &> /dev/null; then
    echo "Error: Failed to install jq. Please install it manually."
    return 1
  fi
  
  echo "jq installed successfully!"
  return 0
}