import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useVideoConfig,
} from 'remotion';

interface Top5PercentProps {
  profileImage?: string;
  topmateUrl?: string;
  baseImageUrl?: string;
}

// Utility function to calculate font size for URL based on length
const calculateUrlFontSize = (url: string, baseFontSize: number = 42, minFontSize: number = 24): number => {
  const urlLength = url.length;
  const maxCharsAtBaseSize = 25; // Approximate characters that fit at base size
  
  if (urlLength <= maxCharsAtBaseSize) {
    return baseFontSize; // Full size for short URLs
  } else if (urlLength <= 35) {
    return Math.max(baseFontSize * 0.8, minFontSize); // 80% for medium URLs
  } else if (urlLength <= 45) {
    return Math.max(baseFontSize * 0.65, minFontSize); // 65% for long URLs
  } else {
    return minFontSize; // Minimum size for very long URLs
  }
};

export const Top5Percent: React.FC<Top5PercentProps> = ({
  profileImage = "placeholder-profile.png",
  topmateUrl = "topmate.io/mattisabigboouyyua",
  baseImageUrl = "https://res.cloudinary.com/topmate/image/upload/v1756984414/sharing_posters/Top_5___awoiny.jpg",
}) => {
  const { width, height } = useVideoConfig();
  
  // Calculate dynamic font size for URL
  const urlFontSize = calculateUrlFontSize(topmateUrl);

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
      
      {/* Profile Image - positioned to cover the black portion completely */}
      <div
        style={{
          position: 'absolute',
          left: 200,
          top: 0,
          right: 0,
          bottom: 368,
          zIndex: 10,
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

      {/* URL at the bottom - aligned with @ symbol */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          bottom: 10,
          height: 60,
          fontSize: urlFontSize,
          fontWeight: 'normal',
          fontFamily: 'PP Agrandir Variable, Arial, sans-serif',
          color: 'black',
          lineHeight: '1',
          zIndex: 10,
          maxWidth: 600,
          wordWrap: 'break-word',
          overflow: 'visible',
        }}
      >
        {topmateUrl}
      </div>
    </AbsoluteFill>
  );
};
