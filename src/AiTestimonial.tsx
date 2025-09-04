import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useVideoConfig,
} from 'remotion';

interface AiTestimonialProps {
  profileImage: string;
  testimonialText: string;
  topmateUrl: string;
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

// Utility function for URL text - only reduces if text doesn't fit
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

// Utility function for testimonial text - prioritizes wrapping, only reduces font if absolutely necessary
const calculateTestimonialFontSize = (text: string, containerWidth: number, containerHeight: number, baseFontSize: number, minFontSize: number = 24): number => {
  const lineHeight = baseFontSize * 1.3;
  const avgCharWidth = baseFontSize * 0.55;
  const charsPerLine = Math.floor(containerWidth / avgCharWidth);
  const words = text.split(' ');
  
  // Estimate lines needed with word wrapping
  let currentLineLength = 0;
  let lines = 1;
  
  for (const word of words) {
    if (currentLineLength + word.length + 1 > charsPerLine) {
      lines++;
      currentLineLength = word.length;
    } else {
      currentLineLength += word.length + 1; // +1 for space
    }
  }
  
  const totalTextHeight = lines * lineHeight;
  
  // If text fits with base font size, use it
  if (totalTextHeight <= containerHeight) {
    return baseFontSize;
  }
  
  // Only reduce font size if text is too long even with wrapping
  const heightScaleFactor = containerHeight / totalTextHeight;
  const calculatedSize = baseFontSize * heightScaleFactor;
  
  return Math.max(calculatedSize, minFontSize);
};

export const AiTestimonial: React.FC<AiTestimonialProps> = ({
  profileImage,
  testimonialText,
  topmateUrl,
  backgroundColor = '#a8c8ec',
  cardBackgroundColor = '#f5f5dc',
}) => {
  const { width, height } = useVideoConfig();
  
  // Calculate dynamic font sizes - keep testimonial font large, only reduce if extremely long
  const testimonialFontSize = calculateTestimonialFontSize(testimonialText, 900, 500, 48, 32);
  const urlFontSize = calculateOptimalFontSize(topmateUrl, 600, 32, 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Main Content Card */}
      <div
        style={{
          position: 'absolute',
          backgroundColor: cardBackgroundColor,
          left: 25,
          top: 25,
          width: width - 50,
          height: height - 50,
          borderRadius: 40,
          padding: 60,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header Text */}
        <div
          style={{
            fontSize: 80,
            fontWeight: 'bold',
            color: 'black',
            textAlign: 'center',
            marginBottom: 60,
            fontStyle: 'italic',
            lineHeight: '0.9',
            letterSpacing: '-3px',
          }}
        >
          What are<br />people saying
        </div>

        {/* Testimonial Text */}
        <div
          style={{
            fontSize: testimonialFontSize,
            fontWeight: 400,
            color: 'black',
            lineHeight: '1.3',
            marginBottom: 40,
            textAlign: 'left',
            letterSpacing: `-${testimonialFontSize * 0.02}px`,
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
            whiteSpace: 'normal',
            width: '100%',
            minHeight: '300px',
            maxHeight: '500px',
            overflow: 'hidden',
          }}
        >
          {testimonialText}
        </div>

        {/* AI Summary Note */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: '#888',
            fontStyle: 'italic',
            marginBottom: 40,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginTop: 'auto',
          }}
        >
          <span style={{ fontSize: '32px' }}>✨</span>
          AI-based summary based on reviews on topmate
        </div>

        {/* Bottom Profile Section */}
        <div
          style={{
            marginTop: 'auto',
            height: 80,
            backgroundColor: 'white',
            borderRadius: 40,
            border: '3px solid black',
            display: 'flex',
            alignItems: 'center',
            padding: '0 30px',
            gap: '20px',
            flexShrink: 0,
          }}
        >
          {/* Profile Image */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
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

          {/* URL Text */}
          <div
            style={{
              fontSize: urlFontSize,
              fontWeight: 600,
              color: 'black',
              letterSpacing: `-${urlFontSize * 0.03}px`,
              flex: 1,
            }}
          >
            {topmateUrl}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
