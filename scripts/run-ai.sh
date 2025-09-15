#!/bin/bash

# Script to run codex AI with a prompt
# Usage: ./run-ai.sh "your prompt here"

# Check if prompt is provided
if [ $# -eq 0 ]; then
    echo "Error: No prompt provided."
    echo "Usage: $0 \"your prompt here\""
    exit 1
fi

PROMPT="$1"

# Set CODEX_HOME
export CODEX_HOME="$(git rev-parse --show-toplevel)/.codex"

# Check if we're in a git repo
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "Error: Not in a git repository."
    exit 1
fi

# Get the original directory
ORIGINAL_DIR="$(pwd)"

# Change to src directory
if [ ! -d "src" ]; then
    echo "Error: src directory not found."
    exit 1
fi

cd src

# Check if codex is available
if ! command -v codex &> /dev/null; then
    echo "Error: codex command not found. Please ensure codex is installed and in PATH."
    cd "$ORIGINAL_DIR"
    exit 1
fi

echo "Initializing git repository in src..."
git init

echo "Running codex with prompt: $PROMPT"
codex exec --full-auto "$PROMPT"

echo "Cleaning up git repository..."
# Safety check: ensure we're still in src and .git exists
if [ "$(basename $(pwd))" = "src" ] && [ -d ".git" ]; then
    rm -rf .git
    echo "Git repository removed."
else
    echo "Warning: Could not safely remove .git directory. Please check manually."
fi

cd "$ORIGINAL_DIR"

echo "Script completed."