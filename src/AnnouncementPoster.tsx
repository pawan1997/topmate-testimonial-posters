import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import topmateLogo from '../assets/topmatelogo.svg';

interface AnnouncementPosterProps {
  // Profile Information
  profileImageUrl?: string;
  displayName: string;
  userProfileLink: string;
  
  // Content
  mainTitle?: string;
  bulletPoints?: string[];
  
  // Styling
  backgroundColor?: string;
  contentBoxColor?: string;
  accentColor?: string;
  textColor?: string;
  
  // Layout Options
  showProfileImage?: boolean;
  showBulletPoints?: boolean;
  showCallToAction?: boolean;
}

export const AnnouncementPoster: React.FC<AnnouncementPosterProps> = ({
  // Profile Information
  profileImageUrl,
  displayName = "Dr. Aditi Paul",
  userProfileLink = "topmate.io/draditipaul",
  
  // Content
  mainTitle = "Let's Connect",
  bulletPoints = [
    "30 min Clarity Call with Aditi Paul",
    "30 min Clarity Call with Aditi Paul",
    "30 min Clarity Call with Aditi Paul"
  ],
  
  // Styling - Exact colors from the Canva image
  backgroundColor = "#E74C3C", // Red background
  contentBoxColor = "#F5F0E8", // Light cream/beige boxes
  accentColor = "#C0392B", // Darker red for accents
  textColor = "#2C2C2C", // Dark text
  
  // Layout Options
  showProfileImage = true,
  showBulletPoints = true,
  showCallToAction = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Smooth spring animations
  const profileSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
  });

  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 15,
  });

  const bulletsSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 30,
  });

  const ctaSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 45,
  });

  // Generate initials from display name
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: backgroundColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
      }}
    >
      {/* Main content container - Exact Canva Layout */}
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Top Row - Profile Left, Content Right */}
        <div
          style={{
            display: 'flex',
            gap: '32px',
            flex: '1',
            alignItems: 'stretch',
          }}
        >
          {/* Left Section - Profile */}
          <div
            style={{
              flex: '0 0 40%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Profile content box */}
            <div
              style={{
                backgroundColor: contentBoxColor,
                borderRadius: '20px',
                padding: '40px 32px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                transform: `scale(${profileSpring})`,
                opacity: profileSpring,
              }}
            >
              {/* Profile image or initials */}
              {showProfileImage && (
                <div
                  style={{
                    width: '220px',
                    height: '220px',
                    borderRadius: '20px',
                    backgroundColor: '#8B4513',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px',
                    overflow: 'hidden',
                  }}
                >
                  {profileImageUrl ? (
                    <img 
                      src={profileImageUrl} 
                      alt={displayName}
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '20px',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <span style={{ 
                      color: 'white', 
                      fontSize: '80px', 
                      fontWeight: 'bold',
                      textAlign: 'center',
                      lineHeight: '1'
                    }}>
                      {getInitials(displayName)}
                    </span>
                  )}
                </div>
              )}

              {/* Display name */}
              <div
                style={{
                  fontSize: '48px',
                  fontWeight: '900',
                  color: textColor,
                  textAlign: 'center',
                  lineHeight: '1.1',
                  fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
                }}
              >
                {displayName}
              </div>
            </div>
          </div>

          {/* Right Section - Main Title and Bullet Points */}
          <div
            style={{
              flex: '1',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              justifyContent: 'center',
            }}
          >
            {/* Main title box */}
            <div
              style={{
                backgroundColor: contentBoxColor,
                borderRadius: '20px',
                padding: '40px 32px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                transform: `translateY(${interpolate(titleSpring, [0, 1], [20, 0])}px)`,
                opacity: titleSpring,
              }}
            >
              <div
                style={{
                  fontSize: '80px',
                  fontWeight: '900',
                  color: textColor,
                  textAlign: 'left',
                  lineHeight: '0.9',
                  fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
                }}
              >
                {mainTitle}
              </div>
            </div>

            {/* Bullet points box */}
            {showBulletPoints && bulletPoints && bulletPoints.length > 0 && (
              <div
                style={{
                  backgroundColor: contentBoxColor,
                  borderRadius: '20px',
                  padding: '32px',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                  transform: `translateY(${interpolate(bulletsSpring, [0, 1], [20, 0])}px)`,
                  opacity: bulletsSpring,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {bulletPoints.map((point, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '16px',
                      }}
                    >
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: textColor,
                          flexShrink: 0,
                          marginTop: '10px',
                        }}
                      />
                      <div
                        style={{
                          fontSize: '32px',
                          color: textColor,
                          fontWeight: '500',
                          lineHeight: '1.3',
                          fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
                        }}
                      >
                        {point}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section - Call to Action */}
        {showCallToAction && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              paddingRight: '0px',
            }}
          >
            <div
              style={{
                backgroundColor: contentBoxColor,
                borderRadius: '20px',
                padding: '24px 32px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
                opacity: ctaSpring,
                width: 'auto',
                minWidth: '400px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '16px',
                }}
              >
                {/* Topmate logo */}
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: accentColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img 
                    src={topmateLogo} 
                    alt="Topmate" 
                    style={{
                      width: '24px',
                      height: '24px',
                      filter: 'brightness(0) invert(1)',
                    }}
                  />
                </div>

                {/* User profile link */}
                <div
                  style={{
                    fontSize: '28px',
                    color: textColor,
                    fontWeight: '600',
                    fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
                  }}
                >
                  {userProfileLink}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};