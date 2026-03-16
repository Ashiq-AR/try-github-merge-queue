/**
 * Script to simulate a build step.
 * In a real project this would bundle, compile TypeScript, etc.
 */

const fs = require("fs");
const path = require("path");

const distDir = path.join(__dirname, "..", "dist");

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Simulate build: copy src to dist with a timestamp banner
const srcDir = path.join(__dirname, "..", "src");
const files = fs.readdirSync(srcDir);

files.forEach((file) => {
  const content = fs.readFileSync(path.join(srcDir, file), "utf8");
  const banner = `// Built at: ${new Date().toISOString()}\n`;
  fs.writeFileSync(path.join(distDir, file), banner + content);
});

console.log(`Build complete. ${files.length} file(s) written to dist/`);
