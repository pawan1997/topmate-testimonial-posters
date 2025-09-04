import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useVideoConfig,
} from 'remotion';

interface NewLaunchProps {
  profileImage?: string;
  displayName?: string;
  baseImageUrl?: string;
}

// Utility function to calculate font size based on text length
const calculateDisplayNameFontSize = (text: string, baseFontSize: number = 68, minFontSize: number = 36): number => {
  const textLength = text.length;
  
  if (textLength <= 15) {
    return baseFontSize; // Full size for short names
  } else if (textLength <= 25) {
    return Math.max(baseFontSize * 0.8, minFontSize); // 80% for medium names
  } else if (textLength <= 35) {
    return Math.max(baseFontSize * 0.65, minFontSize); // 65% for long names
  } else {
    return minFontSize; // Minimum size for very long names
  }
};

export const NewLaunch: React.FC<NewLaunchProps> = ({
  profileImage = "placeholder-profile.png",
  displayName = "Your Name",
  baseImageUrl = "https://res.cloudinary.com/topmate/image/upload/v1756983509/sharing_posters/New_Launch_2_oetgea.jpg",
}) => {
  const { width, height } = useVideoConfig();
  
  // Calculate dynamic font size for display name
  const displayNameFontSize = calculateDisplayNameFontSize(displayName);

  return (
    <AbsoluteFill>
      {/* Base Image */}
      <Img
        src={baseImageUrl}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      
      {/* Profile Section - exactly matching reference positioning */}
      <div
        style={{
          position: 'absolute',
          left: 590,
          top: 80,
          width: 400,
          height: 600,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          zIndex: 10,
        }}
      >
        {/* Profile Image */}
        <div
          style={{
            width: 320,
            height: 320,
            borderRadius: '50%',
            overflow: 'hidden',
            marginBottom: 40,
            marginTop: 60,
            flexShrink: 0, // Prevent shrinking
            flexGrow: 0,   // Prevent growing
          }}
        >
          <Img
            src={profileImage.startsWith('http') ? profileImage : staticFile(profileImage)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </div>
        
        {/* Display Name */}
        <div
          style={{
            fontSize: displayNameFontSize,
            fontWeight: 'bold',
            color: 'black',
            textAlign: 'center',
            letterSpacing: `-${displayNameFontSize * 0.03}px`,
            lineHeight: '0.9',
            maxWidth: '380px',
            wordWrap: 'break-word',
            marginTop: '0px',
            minHeight: '60px', // Ensure consistent spacing
          }}
        >
          {displayName}
        </div>
      </div>
    </AbsoluteFill>
  );
};
