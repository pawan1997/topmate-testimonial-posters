// Constants for the Topmate Testimonial Posters project

export const IMAGES = {
  // Base background image from Cloudinary
  AUG_TOP_BACKGROUND: 'https://res.cloudinary.com/topmate/image/upload/v1756817226/aug_25_recap/Aug_top_0.1.png',
  
  // New background image for Aug Top 1%
  AUG_TOP_1_BACKGROUND: 'https://res.cloudinary.com/topmate/image/upload/v1756818888/aug_25_recap/Aug_top_1_fkbtkc.png',
  
  // New background image for Aug Top 5%
  AUG_TOP_5_BACKGROUND: 'https://res.cloudinary.com/topmate/image/upload/v1756818887/aug_25_recap/Aug_top_5_mxtyrm.png',
  
  // New background image for Aug Streak
  AUG_STREAK_BACKGROUND: 'https://res.cloudinary.com/topmate/image/upload/v1756818888/aug_25_recap/Aug_Steak_yxaucf.png',
  
  // New background image for Perfectly Rated
  AUG_PERFECT_BACKGROUND: 'https://res.cloudinary.com/topmate/image/upload/v1756818888/aug_25_recap/perfectly_rated_xze0tq.png',
  
  // Default profile images
  DEFAULT_PROFILE: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
  
  // Topmate logo
  TOPMATE_LOGO: './assets/topmatelogo.svg'
} as const;

export const POSTER_DIMENSIONS = {
  WIDTH: 1200,
  HEIGHT: 1200,
  
  // Profile image positioning (exact from Figma)
  PROFILE_LEFT: '61.75%',
  PROFILE_TOP: '23.5%',
  PROFILE_WIDTH: '38.25%',
  PROFILE_HEIGHT: '38.25%',
} as const;

export const ANIMATIONS = {
  SPRING_CONFIG: {
    damping: 200,
    stiffness: 100,
    mass: 0.5,
  },
  DELAYS: {
    PROFILE: 10,
    CONTENT: 20,
  }
} as const;
