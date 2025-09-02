import React, { useState, useEffect } from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import { IMAGES, POSTER_DIMENSIONS, ANIMATIONS } from './constants';

interface StaticBackgroundPosterProps {
  // Profile Information (DYNAMIC - only this changes)
  profileImageUrl?: string;
  displayName?: string;
  
  // Background image path
  backgroundImagePath?: string;
  
  // Layout Options
  showProfileImage?: boolean;
  
  // Profile Picture Sizing (matches reference poster exactly)
  // Position: 61.75% from left, 23.5% from top
  // Size: 38.25% width and height (459x459px in 1200x1200 canvas)
  // Border radius: 20px for rounded corners
}

export const StaticBackgroundPoster: React.FC<StaticBackgroundPosterProps> = ({
  // Profile Information - only dynamic element
  profileImageUrl = "",
  displayName = "Your Name",
  
  // Background image - Cloudinary URL
  backgroundImagePath = IMAGES.AUG_TOP_BACKGROUND,
  
  // Layout Options
  showProfileImage = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Reset error state when URL changes
  useEffect(() => {
    setImageError(false);
    setImageLoaded(false);
  }, [profileImageUrl]);
  
  // URL validation function
  const isValidUrl = (url: string) => {
    if (!url || url.trim() === '') return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };
  
  // Determine if we should show image or placeholder
  const shouldShowImage = profileImageUrl && isValidUrl(profileImageUrl) && !imageError;
  
  console.log('StaticBackgroundPoster render:', {
    profileImageUrl,
    isValidUrl: isValidUrl(profileImageUrl || ''),
    imageError,
    shouldShowImage
  });
  
  // Animation spring for profile image entrance
  const profileSpring = spring({
    frame,
    fps,
    config: ANIMATIONS.SPRING_CONFIG,
    durationInFrames: 30,
    delay: ANIMATIONS.DELAYS.PROFILE,
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* STATIC Background Image - Your exact Figma export */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url("${backgroundImagePath}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 1,
        }}
      />

      {/* DYNAMIC Profile Image - positioned exactly as in reference image */}
      {showProfileImage && (
        <div
          style={{
            position: 'absolute',
            left: POSTER_DIMENSIONS.PROFILE_LEFT, // Exact position from reference
            top: POSTER_DIMENSIONS.PROFILE_TOP,   // Exact position from reference
            width: POSTER_DIMENSIONS.PROFILE_WIDTH, // Exact width from reference (459px in 1200px canvas)
            height: POSTER_DIMENSIONS.PROFILE_HEIGHT, // Exact height from reference (459px in 1200px canvas)
            zIndex: 5, // Lower z-index to avoid overlapping with other elements
            opacity: 1, // Always visible
            transform: 'scale(1)', // No scaling animation
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '0', // Remove rounded corners - sharp edges
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none', // Remove border completely
              boxSizing: 'border-box',
            }}
          >
            {/* Dynamic Profile Image or Placeholder */}
            {shouldShowImage ? (
              // Show image if URL is valid and no error
              <img 
                key={profileImageUrl} // Force re-render when URL changes
                src={profileImageUrl} 
                alt={displayName}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  borderRadius: '0', // Sharp corners
                  border: 'none', // Remove border from image since container has it
                  boxSizing: 'border-box',
                }}
                onError={(e) => {
                  console.error('Failed to load profile image:', profileImageUrl);
                  console.error('URL validation result:', isValidUrl(profileImageUrl || ''));
                  setImageError(true);
                  setImageLoaded(false);
                }}
                onLoad={(e) => {
                  console.log('Profile image loaded successfully:', profileImageUrl);
                  setImageError(false);
                  setImageLoaded(true);
                }}
              />
            ) : (
              // Show placeholder if no URL, invalid URL, or image failed to load
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#E9ECEF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '80px',
                  fontWeight: '900',
                  color: '#343A40',
                  textAlign: 'center',
                  lineHeight: '1',
                  fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
                  boxSizing: 'border-box',
                  borderRadius: '0', // Sharp corners - no rounded rectangle
                  margin: '0',
                  padding: '0',
                  border: 'none', // Remove border since container has it
                }}
              >
                {displayName.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StaticBackgroundPoster;
