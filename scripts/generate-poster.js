#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Parse command line arguments
const args = process.argv.slice(2);
const usage = `
Usage: node scripts/generate-poster.js [options]

Options:
  --testimonial <text>     The testimonial content
  --giver <name>           The name of the testimonial giver
  --bg-color <color>       Background color (hex)
  --border-color <color>   Border color (hex)
  --text-color <color>     Text color (hex)
  --output <path>          Output file path
  --help                   Show this help

Example:
  node scripts/generate-poster.js \\
    --testimonial "Great work and excellent communication!" \\
    --giver "John Doe" \\
    --bg-color "#F5F5F5" \\
    --border-color "#E8B4B8" \\
    --text-color "#000000" \\
    --output "out/my-poster.png"
`;

// Parse arguments
const options = {};
for (let i = 0; i < args.length; i += 2) {
  const key = args[i];
  const value = args[i + 1];
  
  if (key === '--help') {
    console.log(usage);
    process.exit(0);
  }
  
  if (!value) {
    console.error('Error: Missing value for option:', key);
    process.exit(1);
  }
  
  options[key] = value;
}

// Validate required options
const required = ['--testimonial', '--giver'];
for (const req of required) {
  if (!options[req]) {
    console.error(`Error: Missing required option: ${req}`);
    console.log(usage);
    process.exit(1);
  }
}

// Set defaults
const config = {
  testimonial: options['--testimonial'],
  giver: options['--giver'],
  bgColor: options['--bg-color'] || '#F5F5F5',
  borderColor: options['--border-color'] || '#E8B4B8',
  textColor: options['--text-color'] || '#000000',
  output: options['--output'] || 'out/testimonial-poster.png'
};

// Create output directory if it doesn't exist
const outputDir = path.dirname(config.output);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Build the remotion command
const remotionCommand = `npx remotion render src/index.ts TestimonialPoster "${config.output}" --image-format=png --props='${JSON.stringify({
  testimonial: config.testimonial,
  testimonialGiver: config.giver,
  backgroundColor: config.bgColor,
  borderColor: config.borderColor,
  textColor: config.textColor,
})}'`;

console.log('Generating testimonial poster...');
console.log('Config:', config);

try {
  execSync(remotionCommand, { stdio: 'inherit' });
  console.log(`✅ Poster generated successfully at: ${config.output}`);
} catch (error) {
  console.error('❌ Error generating poster:', error.message);
  process.exit(1);
} 