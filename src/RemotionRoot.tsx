import {
  Composition,
  continueRender,
  delayRender,
} from 'remotion';
import {TestimonialPoster} from './TestimonialPoster';
import {StaticBackgroundPoster} from './StaticBackgroundPoster';
import {Aug25Top01} from './Aug25Top01';
import { IMAGES, POSTER_DIMENSIONS } from './constants';
import {z} from 'zod';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TestimonialPoster"
        component={TestimonialPoster}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1080}
        schema={z.object({
          testimonial: z.string().describe('The testimonial content text'),
          testimonialGiver: z.string().describe('The name of the person giving the testimonial'),
          backgroundColor: z.string().describe('Background color of the inner content area'),
          borderColor: z.string().describe('Color of the outer border'),
          textColor: z.string().describe('Color of all text elements'),
        })}
        defaultProps={{
          testimonial: "Great practical insight and real world experience that only comes with working on some of the most challenging projects in the industry- highly recommended. Thank you",
          testimonialGiver: "Basheir Hashim",
          backgroundColor: "#F5F5F5",
          borderColor: "#E8B4B8",
          textColor: "#000000"
        }}
      />
      <Composition
        id="StaticBackgroundPoster"
        component={StaticBackgroundPoster as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (your Aug top 0.1% image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - Cloudinary URL
          backgroundImagePath: IMAGES.AUG_TOP_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
      <Composition
        id="Aug25Top01"
        component={Aug25Top01 as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (your Aug top 0.1% image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - Cloudinary URL
          backgroundImagePath: IMAGES.AUG_TOP_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
    </>
  );
};