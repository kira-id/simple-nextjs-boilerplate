#!/bin/bash

# Generic script to generate combined AGENTS.md file
# Usage: ./scripts/generate-conventions.sh [module1] [module2] ...
# If no modules specified, uses all enabled modules

echo "Generating combined conventions file..."

# Source jq utilities
source ./scripts/jq-utils.sh

# Ensure jq is installed
if ! command -v jq &> /dev/null; then
  if ! install_jq; then
    echo "Error: jq is required but could not be installed."
    exit 1
  fi
fi

# Start with default conventions
OUTPUT_FILE="AGENTS.md"
DEFAULT_CONFIG="conventions/default.json"

# Create temporary file for body content
TEMP_BODY=$(mktemp)

# Function to check if a module is enabled
is_module_enabled() {
  local module_config=$1
  
  # Default module is always enabled
  if [[ "$module_config" == *"default.json" ]]; then
    return 0
  fi
  
  # Check if module is enabled by looking for one of its dependencies in package.json
  if jq -e '.dependencies | length > 0' "$module_config" > /dev/null; then
    first_dep=$(jq -r '.dependencies | keys[0]' "$module_config")
    if [ "$first_dep" != "null" ] && jq -e --arg dep "$first_dep" '.dependencies[$dep] != null' package.json > /dev/null; then
      return 0
    fi
  fi
  
  return 1
}

# Collect all core values from specified or enabled modules
echo -e "## Core Values (Mandatory)\n" >> "$TEMP_BODY"

# Determine which modules to process
if [ $# -gt 0 ]; then
  # Process only specified modules
  MODULES_TO_PROCESS=("$@")
else
  # Process all enabled modules
  MODULES_TO_PROCESS=()
  for module_config in conventions/*.json; do
    module_name=$(basename "$module_config" .json)
    if is_module_enabled "$module_config"; then
      MODULES_TO_PROCESS+=("$module_name")
    fi
  done
fi

# Collect core values from all modules to process
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="conventions/${module_name}.json"
  if [ -f "$module_config" ]; then
    if jq -e '.conventions.coreValues | length > 0' "$module_config" > /dev/null; then
      jq -r '.conventions.coreValues[] | "- \(.)"' "$module_config" >> "$TEMP_BODY"
    fi
  fi
done

echo "" >> "$TEMP_BODY"

# Combine all dependencies from specified or enabled modules
echo "## Available Libraries to Use" >> "$TEMP_BODY"
echo "" >> "$TEMP_BODY"

# Create temporary files
TEMP_LIBS=$(mktemp)
TEMP_UNIQUE=$(mktemp)

# Collect dependencies from all modules to process
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="conventions/${module_name}.json"
  if [ -f "$module_config" ]; then
    if jq -e '.dependencies | length > 0' "$module_config" > /dev/null; then
      jq -r '.dependencies | to_entries[] | "- **\(.key)**: \(.value.version) - \(.value.mainUse)"' "$module_config" >> "$TEMP_LIBS"
    fi
  fi
done

# Sort and remove duplicates
sort "$TEMP_LIBS" | uniq > "$TEMP_UNIQUE"
cat "$TEMP_UNIQUE" >> "$TEMP_BODY"
echo "" >> "$TEMP_BODY"

# Clean up temporary files
rm "$TEMP_LIBS"
rm "$TEMP_UNIQUE"

# Note: Development Dependencies section intentionally omitted per repository guidelines

# Add detailed library information for all modules that have it
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="conventions/${module_name}.json"
  if [ -f "$module_config" ]; then
    # Add any additional conventions sections
    if jq -e '.conventions.engineChoiceGuidelines | length > 0' "$module_config" > /dev/null; then
      echo "## Engine Choice Guidelines" >> "$TEMP_BODY"
      echo "" >> "$TEMP_BODY"
      jq -r '.conventions.engineChoiceGuidelines[]' "$module_config" >> "$TEMP_BODY"
      echo "" >> "$TEMP_BODY"
    fi
  fi
done

# Update AGENTS.md
SRC_FILE="src/AGENTS.md"
TEMP_SRC_BODY=$(mktemp)
sed 's/src\///g' "$TEMP_BODY" > "$TEMP_SRC_BODY"

# Function to update file with preserved header
update_file() {
  local target_file=$1
  local body_file=$2
  if [ -f "$target_file" ]; then
    # Extract header up to and including ---
    HEADER=$(sed -n '1,/^---$/p' "$target_file")
    printf '%s\n' "$HEADER" > "$target_file.tmp"
    echo "" >> "$target_file.tmp"
    cat "$body_file" >> "$target_file.tmp"
    mv "$target_file.tmp" "$target_file"
  else
    # Standard header
    cat > "$target_file" << 'EOF'
# Project Conventions

> These conventions are generated from @conventions.

---

EOF
    cat "$body_file" >> "$target_file"
  fi
}

update_file "$OUTPUT_FILE" "$TEMP_BODY"
update_file "$SRC_FILE" "$TEMP_SRC_BODY"

# Clean up temporary body files
rm "$TEMP_BODY" "$TEMP_SRC_BODY"

echo "✅ Combined conventions file generated at $OUTPUT_FILE"

