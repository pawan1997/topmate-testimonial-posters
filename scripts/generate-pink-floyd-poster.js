const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Pink Floyd poster configurations
const pinkFloydConfigs = [
  {
    name: 'august-highlights',
    // Profile Information
    displayName: 'Your Name',
    userProfileLink: 'topmate.io/yourprofile',
    profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    
    // Content
    mainTitle: 'My August Highlights',
    subtitle: 'on topmate',
    achievementText: 'Got 5/5 rating on every booking',
    
    // Styling - Pink Floyd theme
    backgroundColor: '#f28cbb', // Pink from the original
    accentColor: '#141414', // Dark text
    textColor: '#141414', // Dark text
    
    // Layout Options
    showProfileImage: true,
    showFlowerBouquet: true,
    showTopmateLogo: true
  },
  {
    name: 'monthly-success',
    // Profile Information
    displayName: 'Sarah Johnson',
    userProfileLink: 'topmate.io/sarahjohnson',
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    
    // Content
    mainTitle: 'My Monthly Success',
    subtitle: 'on topmate',
    achievementText: 'Achieved 100% satisfaction rate',
    
    // Styling - Blue variant
    backgroundColor: '#87CEEB', // Sky blue
    accentColor: '#2C3E50', // Dark blue
    textColor: '#2C3E50',
    
    // Layout Options
    showProfileImage: true,
    showFlowerBouquet: true,
    showTopmateLogo: true
  },
  {
    name: 'perfect-rating',
    // Profile Information
    displayName: 'Alex Chen',
    userProfileLink: 'topmate.io/alexchen',
    
    // Content
    mainTitle: 'Perfect Rating',
    subtitle: 'achieved',
    achievementText: 'Maintained 5-star rating for 6 months',
    
    // Styling - Green variant
    backgroundColor: '#98FB98', // Pale green
    accentColor: '#228B22', // Forest green
    textColor: '#228B22',
    
    // Layout Options
    showProfileImage: true,
    showFlowerBouquet: true,
    showTopmateLogo: true
  }
];

// Function to generate a poster
function generatePoster(config) {
  const outputDir = path.join(__dirname, '..', 'out', `${config.name}-pink-floyd-poster`);
  
  // Create props JSON file for this config
  const propsPath = path.join(__dirname, '..', 'temp-props.json');
  fs.writeFileSync(propsPath, JSON.stringify(config, null, 2));
  
  const command = `npx remotion render src/index.ts PinkFloydPoster "${outputDir}" --props="${propsPath}" --frames=0-0 --sequence`;
  
  try {
    console.log(`Generating ${config.name} Pink Floyd poster...`);
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ Generated: ${outputDir}/element-0.png`);
    
    // Clean up temp props file
    fs.unlinkSync(propsPath);
  } catch (error) {
    console.error(`❌ Error generating ${config.name} poster:`, error.message);
    // Clean up temp props file even on error
    try {
      fs.unlinkSync(propsPath);
    } catch (e) {
      // Ignore cleanup errors
    }
  }
}

// Function to generate all posters
function generateAllPosters() {
  console.log('🌸 Generating Pink Floyd Style "My Highlights" Posters...\n');
  
  // Create out directory if it doesn't exist
  const outDir = path.join(__dirname, '..', 'out');
  try {
    execSync(`mkdir -p "${outDir}"`, { stdio: 'inherit' });
  } catch (error) {
    // Directory might already exist
  }
  
  pinkFloydConfigs.forEach((config, index) => {
    console.log(`\n--- Poster ${index + 1}/${pinkFloydConfigs.length} ---`);
    console.log(`🎨 Theme: ${config.name}`);
    console.log(`👤 Profile: ${config.displayName}`);
    console.log(`🔗 Link: ${config.userProfileLink}`);
    generatePoster(config);
  });
  
  console.log('\n🎉 All Pink Floyd style posters generated successfully!');
  console.log('📁 Check the "out" folder for your generated posters.');
  console.log('📝 Each poster is saved as element-0.png in its respective folder.');
}

// Run the script
if (require.main === module) {
  generateAllPosters();
}

module.exports = { generatePoster, generateAllPosters, pinkFloydConfigs };
