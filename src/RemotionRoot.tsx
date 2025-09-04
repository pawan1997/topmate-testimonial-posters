import {
  Composition,
  continueRender,
  delayRender,
} from 'remotion';
import {TestimonialPoster} from './TestimonialPoster';
import {StaticBackgroundPoster} from './StaticBackgroundPoster';
import {Aug25Top01} from './Aug25Top01';
import {Aug25Top1} from './Aug25Top1';
import {Aug25Top5} from './Aug25Top5';
import {AugStreak25} from './AugStreak25';
import {AugPerfect25} from './AugPerfect25';
import {LetsConnectPoster} from './LetsConnectPoster';
import {AiTestimonial} from './AiTestimonial';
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
      <Composition
        id="Aug25Top1"
        component={Aug25Top1 as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (Aug Top 1% image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - New Cloudinary URL for Top 1%
          backgroundImagePath: IMAGES.AUG_TOP_1_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
      <Composition
        id="Aug25Top5"
        component={Aug25Top5 as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (Aug Top 5% image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - New Cloudinary URL for Top 5%
          backgroundImagePath: IMAGES.AUG_TOP_5_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
      <Composition
        id="AugStreak25"
        component={AugStreak25 as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (Aug Streak image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - New Cloudinary URL for Aug Streak
          backgroundImagePath: IMAGES.AUG_STREAK_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
      <Composition
        id="AugPerfect25"
        component={AugPerfect25 as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={POSTER_DIMENSIONS.WIDTH}
        height={POSTER_DIMENSIONS.HEIGHT}
        schema={z.object({
          // Profile Information (DYNAMIC - only this changes)
          profileImageUrl: z.string().optional().describe('URL for the profile image - will be positioned at exact size as reference (459x459px in 1200x1200 canvas)'),
          displayName: z.string().optional().describe('The display name of the person - used for initials if no image provided'),
          
          // Background image path
          backgroundImagePath: z.string().optional().describe('Path to the background image file (Perfectly Rated image)'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image - positioned at 61.75% left, 23.5% top with 38.25% size'),
        })}
        defaultProps={{
          // Profile Information - only dynamic element
          profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
          displayName: "Your Name",
          
          // Background image - New Cloudinary URL for Perfectly Rated
          backgroundImagePath: IMAGES.AUG_PERFECT_BACKGROUND,
          
          // Layout Options
          showProfileImage: true
        }}
      />
      <Composition
        id="LetsConnectPoster"
        component={LetsConnectPoster}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={680}
        schema={z.object({
          profileImage: z.string().describe('URL or path to the profile image'),
          name: z.string().describe('The name to display on the poster'),
          services: z.array(z.string()).describe('Array of services to display (max 3)'),
          topmateUrl: z.string().describe('The Topmate URL without the protocol'),
          backgroundColor: z.string().optional().describe('Background color of the poster'),
          cardBackgroundColor: z.string().optional().describe('Background color of the cards'),
        })}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          name: "Dr Aditi Paul",
          services: ["Service 1", "Service 2", "Service 3"],
          topmateUrl: "topmate.io/draditipaul",
          backgroundColor: "#e44331",
          cardBackgroundColor: "#fcedea",
        }}
      />
      <Composition
        id="AiTestimonial"
        component={AiTestimonial}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1080}
        schema={z.object({
          profileImage: z.string().describe('URL or path to the profile image'),
          testimonialText: z.string().describe('The AI-generated testimonial text based on reviews'),
          topmateUrl: z.string().describe('The Topmate URL without the protocol'),
          backgroundColor: z.string().optional().describe('Background color of the poster'),
          cardBackgroundColor: z.string().optional().describe('Background color of the main card'),
        })}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          testimonialText: "Shivam Kumar's guidance has been greatly appreciated for personal growth and time management skills. He is applauded for providing insightful knowledge about world-changing technologies. Beginning to end, his sessions are highly esteemed.",
          topmateUrl: "topmate.io/draditipaul",
          backgroundColor: "#a8c8ec",
          cardBackgroundColor: "#f5f5dc",
        }}
      />
    </>
  );
};