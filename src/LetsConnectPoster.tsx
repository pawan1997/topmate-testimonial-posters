import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useVideoConfig,
} from 'remotion';

interface LetsConnectPosterProps {
  profileImage: string;
  name: string;
  services: string[];
  topmateUrl: string;
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

// Utility function to calculate font size - only reduces if text doesn't fit
const calculateOptimalFontSize = (text: string, containerWidth: number, baseFontSize: number, minFontSize: number = 16): number => {
  // Approximate character width ratio (adjusted for better accuracy)
  const avgCharWidth = baseFontSize * 0.55; // More accurate character width estimation
  const estimatedTextWidth = text.length * avgCharWidth;
  
  // If text fits at base size, use base size
  if (estimatedTextWidth <= containerWidth) {
    return baseFontSize;
  }
  
  // Only reduce if text is too long
  const scaleFactor = containerWidth / estimatedTextWidth;
  const calculatedSize = baseFontSize * scaleFactor;
  
  return Math.max(calculatedSize, minFontSize);
};

// Utility function for multi-line text - maintains base size unless overflow occurs
const calculateMultiLineFontSize = (text: string, containerWidth: number, containerHeight: number, baseFontSize: number, minFontSize: number = 16): number => {
  // First check if single line fits
  const singleLineFontSize = calculateOptimalFontSize(text, containerWidth, baseFontSize, minFontSize);
  
  // If we had to reduce font size for width, use that
  if (singleLineFontSize < baseFontSize) {
    return singleLineFontSize;
  }
  
  // Check height constraints with base font size
  const words = text.split(' ');
  const avgCharWidth = baseFontSize * 0.55;
  const charsPerLine = Math.floor(containerWidth / avgCharWidth);
  const wordsPerLine = Math.floor(charsPerLine / (words.reduce((acc, word) => acc + word.length, 0) / words.length + 1)); // +1 for space
  const estimatedLines = Math.ceil(words.length / wordsPerLine);
  const lineHeight = baseFontSize * 1.2;
  const totalTextHeight = estimatedLines * lineHeight;
  
  // If height is fine, use base font size
  if (totalTextHeight <= containerHeight) {
    return baseFontSize;
  }
  
  // Only reduce if height overflow occurs
  const heightScaleFactor = containerHeight / totalTextHeight;
  const calculatedSize = baseFontSize * heightScaleFactor;
  
  return Math.max(calculatedSize, minFontSize);
};

export const LetsConnectPoster: React.FC<LetsConnectPosterProps> = ({
  profileImage,
  name,
  services = ['Service 1', 'Service 2', 'Service 3'],
  topmateUrl,
  backgroundColor = '#e44331',
  cardBackgroundColor = '#fcedea',
}) => {
  const { width, height } = useVideoConfig();
  
  // Calculate dynamic font sizes - keep name font large, allow wrapping
  const nameFontSize = 50; // Keep constant large font size for readability
  const urlFontSize = calculateOptimalFontSize(topmateUrl, 420, 32, 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Left Profile Card */}
      <div
        style={{
          position: 'absolute',
          backgroundColor: cardBackgroundColor,
          height: 584,
          left: 49,
          borderRadius: 38,
          top: 50,
          width: 391,
        }}
      />

      {/* Profile Image Container */}
      <div
        style={{
          position: 'absolute',
          backgroundColor: 'white',
          left: 70,
          top: 79,
          width: 350,
          height: 300,
          borderRadius: 45,
          overflow: 'hidden',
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

      {/* Name */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 400,
          width: 341,
          height: 200,
          fontSize: nameFontSize,
          fontWeight: 600,
          color: 'black',
          lineHeight: '1.1',
          letterSpacing: `-${nameFontSize * 0.05}px`,
          wordBreak: 'break-word',
          overflowWrap: 'break-word',
          whiteSpace: 'normal',
          overflow: 'visible',
          paddingTop: '10px',
        }}
      >
        {name}
      </div>

      {/* Right Services Card */}
      <div
        style={{
          position: 'absolute',
          backgroundColor: cardBackgroundColor,
          height: 449,
          left: 467,
          borderRadius: 32,
          top: 51,
          width: 561,
        }}
      />

      {/* Let's Connect Title */}
      <div
        style={{
          position: 'absolute',
          left: 500,
          top: 80,
          fontSize: 50,
          fontWeight: 'bold',
          color: 'black',
          lineHeight: '0.8',
          letterSpacing: '-2.5px',
        }}
      >
        Let's Connect
      </div>

      {/* Services */}
      {services.slice(0, 3).map((service, index) => {
        // Calculate optimal font size for each service individually - start with large base size
        const currentServiceFontSize = calculateOptimalFontSize(service, 500, 40, 20);
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: 500,
              top: 165 + (index * 111), // 165, 276, 387
              width: 500,
              height: 100,
              fontSize: currentServiceFontSize,
              fontWeight: 300,
              color: 'black',
              lineHeight: '1.2',
              letterSpacing: `-${currentServiceFontSize * 0.05}px`,
              wordWrap: 'break-word',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {service}
          </div>
        );
      })}

      {/* Bottom URL Card */}
      <div
        style={{
          position: 'absolute',
          backgroundColor: cardBackgroundColor,
          height: 116,
          left: 467,
          borderRadius: 80,
          top: 523,
          width: 563,
        }}
      />

      {/* Topmate Logo - Left positioned */}
      <div
        style={{
          position: 'absolute',
          left: 500,
          top: 547,
          width: 63,
          height: 69,
        }}
      >
        <Img
          src={staticFile('topmate-dark-cropped.svg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* URL Text */}
      <div
        style={{
          position: 'absolute',
          left: 579,
          top: 547,
          width: 380,
          height: 69,
          fontSize: urlFontSize,
          fontWeight: 400,
          color: 'black',
          letterSpacing: `-${urlFontSize * 0.05}px`,
          wordWrap: 'break-word',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {topmateUrl}
      </div>

      {/* Arrow Icon */}
      <div
        style={{
          position: 'absolute',
          left: 975,
          top: 564,
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 17L17 7M17 7H7M17 7V17"
            stroke="black"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
