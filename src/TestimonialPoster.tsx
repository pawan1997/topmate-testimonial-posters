import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import topmateLogo from '../assets/topmatelogo.svg';

interface TestimonialPosterProps {
  testimonial?: string;
  testimonialGiver?: string;
  backgroundColor?: string;
}

// Function to calculate dynamic font size based on text length
const calculateFontSize = (text: string): string => {
  const length = text.length;
  
  if (length <= 150) {
    return 'clamp(32px, 5vw, 56px)';
  } else if (length <= 300) {
    return 'clamp(28px, 4.5vw, 48px)';
  } else if (length <= 500) {
    return 'clamp(24px, 4vw, 42px)';
  } else if (length <= 700) {
    return 'clamp(20px, 3.5vw, 36px)';
  } else if (length <= 900) {
    return 'clamp(18px, 3vw, 32px)';
  } else {
    return 'clamp(16px, 2.5vw, 28px)';
  }
};

export const TestimonialPoster: React.FC<TestimonialPosterProps> = ({
  testimonial = "[Your testimonial here]",
  testimonialGiver = "[giver missing]",
  backgroundColor = "#E8B4B8",
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Calculate dynamic font size
  const dynamicFontSize = calculateFontSize(testimonial);

  // Spring animations
  const textSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
    },
    from: 0.8,
    to: 1,
  });

  const nameSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
    },
    from: 0.8,
    to: 1,
    delay: 10,
  });

  const logoSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
    },
    from: 0.8,
    to: 1,
    delay: 20,
  });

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
      }}
    >
      {/* Inner content area */}
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Quote mark */}
        <div
          style={{
            position: 'absolute',
            top: '40px',
            left: '40px',
            fontSize: '100px',
            lineHeight: '1',
            color: '#000000', // Fixed color
            opacity: 0.3,
            fontFamily: 'Georgia, serif',
            transform: `scale(${textSpring})`,
          }}
        >
          "
        </div>

        {/* Testimonial text */}
        <div
          style={{
            fontSize: dynamicFontSize,
            color: '#000000', // Fixed color
            fontFamily: 'Georgia, serif',
            textAlign: 'left',
            maxWidth: '900px',
            marginTop: '80px',
            marginLeft: '0px',
            marginRight: '40px',
            lineHeight: '1.4',
            flex: '1',
            display: 'flex',
            alignItems: 'flex-start',
            overflow: 'hidden',
            transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
            opacity: textSpring,
          }}
        >
          {testimonial}
        </div>

        {/* Bottom section with name and logo */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginTop: '10px',
            flexShrink: 0,
          }}
        >
          {/* Testimonial giver name */}
          <div
            style={{
              fontSize: '42px',
              color: '#000000', // Fixed color
              fontFamily: 'Brush Script MT, cursive',
              transform: `translateY(${interpolate(nameSpring, [0, 1], [20, 0])}px)`,
              opacity: nameSpring,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '500px',
            }}
          >
            — {testimonialGiver}
          </div>

          {/* Topmate logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              transform: `scale(${logoSpring})`,
              opacity: logoSpring,
            }}
          >
            <img 
              src={topmateLogo} 
              alt="Topmate" 
              style={{
                height: '54px',
                width: 'auto',
                filter: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}; 