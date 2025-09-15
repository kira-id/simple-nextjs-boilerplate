#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const micromatch = require("micromatch");

// --- 1. Get Configuration from package.json ---
const packageJsonPath = path.resolve(process.cwd(), "package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
const lintStagedConfig = packageJson["lint-staged"];

if (!lintStagedConfig) {
  console.error('❌ No "lint-staged" configuration found in package.json.');
  process.exit(1);
}

// --- 2. Get All Changed Files ---
let changedFiles;
try {
  const gitOutput = execSync("git diff --name-only HEAD").toString().trim();
  changedFiles = gitOutput ? gitOutput.split("\n") : [];

  // Include untracked files
  const untrackedOutput = execSync("git ls-files --others --exclude-standard").toString().trim();
  const untrackedFiles = untrackedOutput ? untrackedOutput.split("\n") : [];

  // Merge and dedupe
  changedFiles = [...new Set([...changedFiles, ...untrackedFiles].filter(Boolean))];
} catch (error) {
  console.error("❌ Could not get changed files. Are you in a git repository?");
  process.exit(1);
}

console.log(`Changed files: ${changedFiles.join(", ")}`);

if (changedFiles.length === 0) {
  console.log("✅ No changes detected since the last commit. All good!");
  process.exit(0);
}

console.log("🔍 Found changed files. Running tasks...");

// --- 3. Match Files to Config and Run Commands ---
// Use a Set to ensure commands are run only once if multiple globs match the same command group
const commandsToRun = new Set();

for (const glob in lintStagedConfig) {
  const commands = lintStagedConfig[glob];
  const matchingFiles = micromatch(changedFiles, [glob]);
  console.log(`\n🔹 Checking glob: "${glob}"`);
  console.log(
    `   - Matching files: ${matchingFiles.length > 0 ? matchingFiles.join(", ") : "None"}`,
  );
  if (matchingFiles.length > 0) {
    const fileList = matchingFiles.join(" ");

    // For each command associated with the glob, run it with the matching files
    commands.forEach((command) => {
      // This logic can be customized if needed.
      const commandToExecute = `${command} ${fileList}`;
      commandsToRun.add(commandToExecute);
    });
  }
}

// --- 4. Execute the collected commands ---
if (commandsToRun.size === 0) {
  console.log("✅ No matching linters for the changed files.");
  process.exit(0);
}

console.log("🚀 Executing commands...");
for (const command of commandsToRun) {
  console.log(`\n$ ${command}`);
  try {
    execSync(command, { stdio: "inherit", ignore: true });
  } catch (error) {
    console.error(`\n⚠️ Command failed but continuing: ${command}`);
    console.error(`Error: ${error.message}`);
  }
}

console.log("\n✨ All commands executed (some may have failed)!");
