#!/bin/bash

# Generic script to generate combined conventions.md file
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
OUTPUT_FILE="CONVENTIONS.md"
DEFAULT_CONFIG="modules/configs/default.json"

# Create initial file with project header and intro
echo "# Project Conventions" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"
echo "> These conventions are generated from @modules/configs." >> "$OUTPUT_FILE"
echo "> Use pnpm." >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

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
echo "## Core Values (Mandatory)" >> "$OUTPUT_FILE"

# Determine which modules to process
if [ $# -gt 0 ]; then
  # Process only specified modules
  MODULES_TO_PROCESS=("$@")
else
  # Process all enabled modules
  MODULES_TO_PROCESS=()
  for module_config in modules/configs/*.json; do
    module_name=$(basename "$module_config" .json)
    if is_module_enabled "$module_config"; then
      MODULES_TO_PROCESS+=("$module_name")
    fi
  done
fi

# Collect core values from all modules to process
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="modules/configs/${module_name}.json"
  if [ -f "$module_config" ]; then
    if jq -e '.conventions.coreValues | length > 0' "$module_config" > /dev/null; then
      jq -r '.conventions.coreValues[] | "- \(.)"' "$module_config" >> "$OUTPUT_FILE"
    fi
  fi
done

echo "" >> "$OUTPUT_FILE"

# Combine all dependencies from specified or enabled modules
echo "## Core Libraries" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Create temporary files
TEMP_LIBS=$(mktemp)
TEMP_UNIQUE=$(mktemp)

# Collect dependencies from all modules to process
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="modules/configs/${module_name}.json"
  if [ -f "$module_config" ]; then
    if jq -e '.dependencies | length > 0' "$module_config" > /dev/null; then
      jq -r '.dependencies | to_entries[] | "- **[\(.key)](https://www.npmjs.com/package/\(.key))**: \(.value.version)"' "$module_config" >> "$TEMP_LIBS"
    fi
  fi
done

# Sort and remove duplicates
sort "$TEMP_LIBS" | uniq > "$TEMP_UNIQUE"
cat "$TEMP_UNIQUE" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Clean up temporary files
rm "$TEMP_LIBS"
rm "$TEMP_UNIQUE"

# Add devDependencies section
echo "## Development Dependencies" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Create temporary files for devDependencies
TEMP_DEV_DEPS=$(mktemp)
TEMP_DEV_UNIQUE=$(mktemp)

# Collect devDependencies from all modules to process
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="modules/configs/${module_name}.json"
  if [ -f "$module_config" ]; then
    if jq -e '.devDependencies | length > 0' "$module_config" > /dev/null; then
      jq -r '.devDependencies | to_entries[] | "- **[\(.key)](https://www.npmjs.com/package/\(.key))**: \(.value.version)"' "$module_config" >> "$TEMP_DEV_DEPS"
    fi
  fi
done

# Sort and remove duplicates
sort "$TEMP_DEV_DEPS" | uniq > "$TEMP_DEV_UNIQUE"
cat "$TEMP_DEV_UNIQUE" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Clean up temporary files
rm "$TEMP_DEV_DEPS"
rm "$TEMP_DEV_UNIQUE"

# Add detailed library information for all modules that have it
for module_name in "${MODULES_TO_PROCESS[@]}"; do
  module_config="modules/configs/${module_name}.json"
  if [ -f "$module_config" ]; then
    # Add any additional conventions sections
    if jq -e '.conventions.engineChoiceGuidelines | length > 0' "$module_config" > /dev/null; then
      echo "## Engine Choice Guidelines" >> "$OUTPUT_FILE"
      echo "" >> "$OUTPUT_FILE"
      jq -r '.conventions.engineChoiceGuidelines[]' "$module_config" >> "$OUTPUT_FILE"
      echo "" >> "$OUTPUT_FILE"
    fi
  fi
done

echo "✅ Combined conventions file generated at $OUTPUT_FILE"
