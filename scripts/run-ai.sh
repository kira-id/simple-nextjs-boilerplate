#!/bin/bash

# Script to run codex AI with a prompt
# Usage: ./run-ai.sh                       # Interactive: type prompt lines, Enter after last, Ctrl+D to end
#        ./run-ai.sh <<EOF                  # Here-document for multi-line
#        your multi-line prompt here
#        EOF
#        # Or pipe: echo -e "line1\nline2" | ./run-ai.sh

# Read prompt from stdin (interactive or piped)
if [ -t 0 ]; then
    echo "Enter your multi-line prompt (press Enter after last line, then Ctrl+D to end):"
fi
PROMPT=$(cat)
if [ -z "$PROMPT" ]; then
    echo "Error: No prompt provided."
    echo "Usage: See script comments for examples."
    exit 1
fi

# Check if we're in a git repo
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "Error: Not in a git repository."
    exit 1
fi

REPO_ROOT="$(git rev-parse --show-toplevel)"
export CODEX_HOME="${REPO_ROOT}/.codex"
# Get the original directory
ORIGINAL_DIR="$(pwd)"

# Set env variables for Codex and MCP servers
export PROJECT_ROOT="${ORIGINAL_DIR}"

# Preflight: log critical envs (mask API key)
echo "PROJECT_ROOT=${PROJECT_ROOT}"
if [ -n "${OPENROUTER_API_KEY:-}" ]; then
    echo "OPENROUTER_API_KEY=**** set"
else
    echo "Warning: OPENROUTER_API_KEY is not set. OpenRouter requests will fail."
fi

echo "Generating .codex/config.toml from raw template..."
if [ ! -f .codex/config.toml.raw ]; then
    echo "Error: .codex/config.toml.raw not found."
    cd "$ORIGINAL_DIR"
    exit 1
fi
cp .codex/config.toml.raw .codex/config.toml
sed -i "s|\${PROJECT_ROOT}|${PROJECT_ROOT}|g" .codex/config.toml
echo ".codex/config.toml generated."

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

echo "Running codex with prompt:"
codex exec --full-auto "$PROMPT"  # Quotes preserve newlines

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