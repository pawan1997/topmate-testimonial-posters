const { execSync } = require('child_process');
const path = require('path');

// Example "Let's Connect" poster configurations with dynamic profile data
const announcementConfigs = [
  {
    name: 'dr-aditi-paul',
    // Profile Information
    displayName: 'Dr. Aditi Paul',
    userProfileLink: 'topmate.io/draditipaul',
    
    // Content
    mainTitle: "Let's Connect",
    bulletPoints: [
      "30 min Clarity Call with Aditi Paul",
      "30 min Clarity Call with Aditi Paul",
      "30 min Clarity Call with Aditi Paul"
    ],
    
    // Styling - Exact colors from the Canva image
    backgroundColor: "#E74C3C", // Red background
    contentBoxColor: "#F5F0E8", // Light cream/beige
    accentColor: "#C0392B", // Darker red
    textColor: "#2C2C2C", // Dark text
    
    // Layout Options
    showProfileImage: true,
    showBulletPoints: true,
    showCallToAction: true
  },
  {
    name: 'business-consultant',
    // Profile Information
    displayName: 'Sarah Johnson',
    userProfileLink: 'topmate.io/sarahjohnson',
    
    // Content
    mainTitle: "Let's Connect",
    bulletPoints: [
      "45 min Strategy Session",
      "Business Growth Planning",
      "Market Analysis Review"
    ],
    
    // Styling
    backgroundColor: "#2E86AB",
    contentBoxColor: "#E8F4F8",
    accentColor: "#A23B72",
    textColor: "#2C3E50",
    
    // Layout Options
    showProfileImage: true,
    showBulletPoints: true,
    showCallToAction: true
  },
  {
    name: 'tech-mentor',
    // Profile Information
    displayName: 'Alex Chen',
    userProfileLink: 'topmate.io/alexchen',
    
    // Content
    mainTitle: "Let's Connect",
    bulletPoints: [
      "1 hour Code Review",
      "Career Guidance Session",
      "Technical Interview Prep"
    ],
    
    // Styling
    backgroundColor: "#6B48FF",
    contentBoxColor: "#F0EDFF",
    accentColor: "#FF6B6B",
    textColor: "#2C3E50",
    
    // Layout Options
    showProfileImage: true,
    showBulletPoints: true,
    showCallToAction: true
  },
  {
    name: 'wellness-coach',
    // Profile Information
    displayName: 'Maria Rodriguez',
    userProfileLink: 'topmate.io/mariarodriguez',
    
    // Content
    mainTitle: "Let's Connect",
    bulletPoints: [
      "30 min Wellness Check-in",
      "Nutrition Planning Session",
      "Mindfulness Practice Guide"
    ],
    
    // Styling
    backgroundColor: "#00B894",
    contentBoxColor: "#E8F8F5",
    accentColor: "#F39C12",
    textColor: "#2C3E50",
    
    // Layout Options
    showProfileImage: true,
    showBulletPoints: true,
    showCallToAction: true
  }
];

// Function to generate a poster
function generatePoster(config) {
  const outputDir = path.join(__dirname, '..', 'out', `${config.name}-poster`);
  
  // Create props JSON file for this config
  const propsPath = path.join(__dirname, '..', 'temp-props.json');
  require('fs').writeFileSync(propsPath, JSON.stringify(config, null, 2));
  
  const command = `npx remotion render src/index.ts AnnouncementPoster "${outputDir}" --props="${propsPath}" --frames=0-0 --sequence`;
  
  try {
    console.log(`Generating ${config.name} poster...`);
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ Generated: ${outputDir}/element-0.png`);
    
    // Clean up temp props file
    require('fs').unlinkSync(propsPath);
  } catch (error) {
    console.error(`❌ Error generating ${config.name} poster:`, error.message);
    // Clean up temp props file even on error
    try {
      require('fs').unlinkSync(propsPath);
    } catch (e) {
      // Ignore cleanup errors
    }
  }
}

// Function to generate all posters
function generateAllPosters() {
  console.log('🎨 Generating Dynamic "Let\'s Connect" Posters...\n');
  
  // Create out directory if it doesn't exist
  const outDir = path.join(__dirname, '..', 'out');
  try {
    execSync(`mkdir -p "${outDir}"`, { stdio: 'inherit' });
  } catch (error) {
    // Directory might already exist
  }
  
  announcementConfigs.forEach((config, index) => {
    console.log(`\n--- Poster ${index + 1}/${announcementConfigs.length} ---`);
    console.log(`👤 Profile: ${config.displayName}`);
    console.log(`🔗 Link: ${config.userProfileLink}`);
    generatePoster(config);
  });
  
  console.log('\n🎉 All dynamic "Let\'s Connect" posters generated successfully!');
  console.log('📁 Check the "out" folder for your generated posters.');
  console.log('📝 Each poster is saved as element-0.png in its respective folder.');
}

// Run the script
if (require.main === module) {
  generateAllPosters();
}

module.exports = { generatePoster, generateAllPosters, announcementConfigs };
