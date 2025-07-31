const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Example testimonials with different themes
const examples = [
  {
    name: "light-theme",
    testimonial: "Great practical insight and real world experience that only comes with working on some of the most challenging projects in the industry- highly recommended. Thank you",
    giver: "Basheir Hashim",
    bgColor: "#F5F5F5",
    borderColor: "#E8B4B8",
    textColor: "#000000"
  },
  {
    name: "dark-theme",
    testimonial: "Exceptional work ethic and attention to detail. The results exceeded our expectations and we couldn't be happier with the collaboration.",
    giver: "Sarah Johnson",
    bgColor: "#2D3748",
    borderColor: "#4A5568",
    textColor: "#FFFFFF"
  },
  {
    name: "blue-theme",
    testimonial: "Professional, reliable, and incredibly talented. The communication was excellent throughout the entire project.",
    giver: "Michael Chen",
    bgColor: "#EBF8FF",
    borderColor: "#90CDF4",
    textColor: "#2D3748"
  },
  {
    name: "green-theme",
    testimonial: "Outstanding problem-solving skills and innovative approach. Highly recommend for any technical challenge.",
    giver: "Emily Rodriguez",
    bgColor: "#F0FFF4",
    borderColor: "#9AE6B4",
    textColor: "#22543D"
  }
];

// Create output directory
const outputDir = path.join(__dirname, '..', 'out', 'examples');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('🎨 Generating example testimonial posters...\n');

examples.forEach((example, index) => {
  console.log(`📝 Generating ${example.name} poster (${index + 1}/${examples.length})...`);
  
  const outputPath = path.join(outputDir, `${example.name}.png`);
  
  const command = `node ${path.join(__dirname, '..', 'scripts', 'generate-poster.js')} \
    --testimonial "${example.testimonial}" \
    --giver "${example.giver}" \
    --bg-color "${example.bgColor}" \
    --border-color "${example.borderColor}" \
    --text-color "${example.textColor}" \
    --output "${outputPath}"`;
  
  try {
    execSync(command, { stdio: 'pipe' });
    console.log(`✅ Generated: ${outputPath}`);
  } catch (error) {
    console.error(`❌ Error generating ${example.name}:`, error.message);
  }
  
  console.log('');
});

console.log('🎉 All example posters generated! Check the out/examples directory.'); 