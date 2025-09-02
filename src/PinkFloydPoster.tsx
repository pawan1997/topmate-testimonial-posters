import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';

interface PinkFloydPosterProps {
  // Profile Information
  profileImageUrl?: string;
  displayName?: string;
  userProfileLink?: string;
  
  // Content
  mainTitle?: string;
  subtitle?: string;
  achievementText?: string;
  
  // Styling
  backgroundColor?: string;
  accentColor?: string;
  textColor?: string;
  
  // Layout Options
  showProfileImage?: boolean;
  showFlowerBouquet?: boolean;
  showTopmateLogo?: boolean;
}

export const PinkFloydPoster: React.FC<PinkFloydPosterProps> = ({
  // Profile Information
  profileImageUrl,
  displayName = "Your Name",
  userProfileLink = "topmate.io/yourprofile",
  
  // Content
  mainTitle = "My August Highlights",
  subtitle = "on topmate",
  achievementText = "Got 5/5 rating on every booking",
  
  // Styling - Pink Floyd theme colors
  backgroundColor = "#f28cbb", // Pink from the original
  accentColor = "#141414", // Dark text
  textColor = "#141414", // Dark text
  
  // Layout Options
  showProfileImage = true,
  showFlowerBouquet = true,
  showTopmateLogo = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Smooth spring animations
  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 10,
  });

  const flowerSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 20,
  });

  const profileSpring = spring({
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

  const ratedSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
    from: 0.8,
    to: 1,
    delay: 40,
  });

  // Background pattern animation
  const patternOpacity = interpolate(
    frame,
    [0, 60],
    [0, 0.3],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: backgroundColor,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Inter", "Segoe UI", "Arial", sans-serif',
      }}
    >
      {/* Golden Ratio Circles Background */}
      <div
        style={{
          position: 'absolute',
          top: '0%',
          left: '0%',
          width: '100%',
          height: '100%',
          opacity: patternOpacity,
          zIndex: 1,
        }}
      >
        {/* Large golden ratio circles */}
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            left: '-20%',
            width: '800px',
            height: '800px',
            border: '3px solid white',
            borderRadius: '50%',
            opacity: 0.4,
            transform: 'rotate(45deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '10%',
            right: '-15%',
            width: '600px',
            height: '600px',
            border: '2px solid white',
            borderRadius: '50%',
            opacity: 0.3,
            transform: 'rotate(-30deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-20%',
            left: '20%',
            width: '400px',
            height: '400px',
            border: '2px solid white',
            borderRadius: '50%',
            opacity: 0.2,
            transform: 'rotate(60deg)',
          }}
        />
      </div>

      {/* Main Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '40px',
        }}
      >
        {/* Top Section - Title and Topmate Logo */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '40px',
            transform: `scale(${titleSpring})`,
            opacity: titleSpring,
          }}
        >
          <div
            style={{
              fontSize: '56px',
              fontWeight: '400',
              color: textColor,
              lineHeight: '1.1',
              fontFamily: '"Cabinet Grotesk", "Inter", sans-serif',
              maxWidth: '500px',
            }}
          >
            <div>{mainTitle}</div>
            <div style={{ fontWeight: '700' }}>{subtitle}</div>
          </div>

          {/* Topmate Logo */}
          {showTopmateLogo && (
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#E44332',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #000',
              }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  backgroundColor: 'white',
                  borderRadius: '50% 0 50% 50%',
                  transform: 'rotate(-45deg)',
                }}
              />
            </div>
          )}
        </div>

        {/* Middle Section - Flower Bouquet and Profile */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1,
            marginBottom: '60px',
          }}
        >
          {/* Flower Bouquet */}
          {showFlowerBouquet && (
            <div
              style={{
                transform: `scale(${flowerSpring}) rotate(${interpolate(frame, [0, 120], [0, 5])}deg)`,
                opacity: flowerSpring,
                position: 'relative',
              }}
            >
              {/* Hand holding flowers illustration */}
              <svg
                width="300"
                height="400"
                viewBox="0 0 300 400"
                style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))' }}
              >
                {/* Hand */}
                <path
                  d="M100 350 Q120 340 140 350 Q160 360 180 350 Q200 340 220 350 L220 380 Q200 390 180 380 Q160 390 140 380 Q120 390 100 380 Z"
                  fill="#D1AFA3"
                  stroke="#262525"
                  strokeWidth="2"
                />
                
                {/* Bouquet wrapper */}
                <path
                  d="M120 200 Q140 180 180 200 L200 340 Q180 350 160 340 Q140 350 120 340 Z"
                  fill="#ADD175"
                  stroke="#262525"
                  strokeWidth="2"
                />
                
                {/* Flowers */}
                {/* Red flower */}
                <g transform="translate(140, 120)">
                  <circle cx="0" cy="0" r="20" fill="#F83A3B" stroke="#262525" strokeWidth="2"/>
                  <circle cx="-15" cy="-10" r="12" fill="#F83A3B" stroke="#262525" strokeWidth="1"/>
                  <circle cx="15" cy="-10" r="12" fill="#F83A3B" stroke="#262525" strokeWidth="1"/>
                  <circle cx="-10" cy="15" r="12" fill="#F83A3B" stroke="#262525" strokeWidth="1"/>
                  <circle cx="10" cy="15" r="12" fill="#F83A3B" stroke="#262525" strokeWidth="1"/>
                  <circle cx="0" cy="0" r="6" fill="#FACF61"/>
                </g>
                
                {/* Yellow flower */}
                <g transform="translate(180, 100)">
                  <path d="M0,-15 L8,-8 L15,0 L8,8 L0,15 L-8,8 L-15,0 L-8,-8 Z" fill="#FACF61" stroke="#262525" strokeWidth="2"/>
                  <circle cx="0" cy="0" r="5" fill="#FA98EF"/>
                </g>
                
                {/* Pink flower */}
                <g transform="translate(110, 110)">
                  <circle cx="0" cy="-12" r="8" fill="#FA98EF" stroke="#262525" strokeWidth="1"/>
                  <circle cx="12" cy="0" r="8" fill="#FA98EF" stroke="#262525" strokeWidth="1"/>
                  <circle cx="0" cy="12" r="8" fill="#FA98EF" stroke="#262525" strokeWidth="1"/>
                  <circle cx="-12" cy="0" r="8" fill="#FA98EF" stroke="#262525" strokeWidth="1"/>
                  <circle cx="0" cy="0" r="6" fill="#FACF61"/>
                </g>
                
                {/* Stems */}
                <line x1="140" y1="140" x2="150" y2="200" stroke="#ADD175" strokeWidth="4"/>
                <line x1="180" y1="120" x2="170" y2="200" stroke="#ADD175" strokeWidth="4"/>
                <line x1="110" y1="130" x2="130" y2="200" stroke="#ADD175" strokeWidth="4"/>
              </svg>
            </div>
          )}

          {/* Profile Image */}
          {showProfileImage && (
            <div
              style={{
                width: '280px',
                height: '280px',
                borderRadius: '20px',
                backgroundColor: '#fff',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transform: `scale(${profileSpring})`,
                opacity: profileSpring,
              }}
            >
              {profileImageUrl ? (
                <img
                  src={profileImageUrl}
                  alt={displayName}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '80px',
                    color: '#ccc',
                  }}
                >
                  📷
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Section - "Perfectly Rated" */}
        <div
          style={{
            transform: `translateY(${interpolate(ratedSpring, [0, 1], [50, 0])}px)`,
            opacity: ratedSpring,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              marginBottom: '20px',
            }}
          >
            <span
              style={{
                fontSize: '80px',
                fontWeight: '400',
                color: textColor,
                marginRight: '20px',
                fontFamily: '"Gilroy", "Inter", sans-serif',
                letterSpacing: '-2px',
              }}
            >
              Perfectly
            </span>
            <span
              style={{
                fontSize: '300px',
                fontWeight: '900',
                color: textColor,
                lineHeight: '0.8',
                fontFamily: '"Gilroy", "Inter", sans-serif',
                letterSpacing: '-15px',
              }}
            >
              Rated
            </span>
          </div>
          
          <div
            style={{
              fontSize: '48px',
              fontWeight: '400',
              color: textColor,
              textAlign: 'right',
              fontFamily: '"Cabinet Grotesk", "Inter", sans-serif',
            }}
          >
            {achievementText}
          </div>
        </div>
      </div>
    </div>
  );
};
