import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';

export const VerifiedSchema = z.object({
  profileImage: z.string().optional(),
  userName: z.string().optional(),
  topmateUrl: z.string().optional(),
});

interface VerifiedProps {
  profileImage?: string;
  userName?: string;
  topmateUrl?: string;
}

// Utility function to calculate font size for user name
const calculateUserNameFontSize = (name: string, baseFontSize: number = 72, minFontSize: number = 48): number => {
  const nameLength = name.length;
  const maxCharsAtBaseSize = 20;
  
  if (nameLength <= maxCharsAtBaseSize) {
    return baseFontSize;
  } else if (nameLength <= 30) {
    return Math.max(baseFontSize * 0.8, minFontSize);
  } else {
    return minFontSize;
  }
};

// Utility function to calculate font size for URL
const calculateUrlFontSize = (url: string, baseFontSize: number = 48, minFontSize: number = 32): number => {
  const urlLength = url.length;
  const maxCharsAtBaseSize = 20;
  
  if (urlLength <= maxCharsAtBaseSize) {
    return baseFontSize;
  } else if (urlLength <= 30) {
    return Math.max(baseFontSize * 0.8, minFontSize);
  } else {
    return minFontSize;
  }
};

export const Verified: React.FC<VerifiedProps> = ({
  profileImage = "placeholder-profile.png",
  userName = "Aishwarya Srinivasan",
  topmateUrl = "topmate.io/manipa",
}) => {
  const { width, height } = useVideoConfig();
  
  // Calculate dynamic font sizes
  const userNameFontSize = calculateUserNameFontSize(userName);
  const urlFontSize = calculateUrlFontSize(topmateUrl);

  // Checkmark pattern component
  const CheckmarkPattern = ({ x, y, size = 84, opacity = 0.3 }: { x: number; y: number; size?: number; opacity?: number }) => (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        opacity,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 84 84" fill="none">
        <circle cx="42" cy="42" r="42" fill="#A0D8D8" />
        <path
          d="M25 42L35 52L59 28"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );

  return (
    <AbsoluteFill>
      {/* Background Image */}
      <Img
        src="https://res.cloudinary.com/topmate/image/upload/v1757064734/sharing_posters/Varified_zgzvrh.png"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />

      {/* Profile Image - Circular */}
      <div
        style={{
          position: 'absolute',
          left: 285,
          top: 375,
          width: 509,
          height: 509,
          borderRadius: '50%',
          overflow: 'hidden',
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

      {/* User Name */}
      <div
        style={{
          position: 'absolute',
          left: 149,
          top: 938,
          width: 788,
          height: 92,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontSize: userNameFontSize,
            fontWeight: 'bold',
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
            whiteSpace: 'normal',
            lineHeight: '1.1',
          }}
        >
          {userName}
        </span>
      </div>

      {/* Topmate URL */}
      <div
        style={{
          position: 'absolute',
          left: 142,
          top: 1036,
          width: 788,
          height: 59,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontSize: urlFontSize,
            fontWeight: 'normal',
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
            whiteSpace: 'normal',
            lineHeight: '1',
          }}
        >
          {topmateUrl}
        </span>
      </div>

      {/* Verified Checkmark Icon */}
      <div
        style={{
          position: 'absolute',
          left: 650,
          top: 765,
          width: 132,
          height: 132,
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile('verified_tick.svg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
