import {
  Composition,
  continueRender,
  delayRender,
} from 'remotion';
import {TestimonialPoster} from './TestimonialPoster';
import {Top5Percent} from './Top5Percent';
import {Top1Percent} from './Top1Percent';
import {Verified, VerifiedSchema} from './Verified';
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
        id="Top5Percent"
        component={Top5Percent}
        durationInFrames={1}
        fps={30}
        width={718}
        height={886}
        schema={z.object({
          profileImage: z.string().optional().describe('URL or path to the profile image'),
          topmateUrl: z.string().optional().describe('Topmate URL to display at the bottom'),
          baseImageUrl: z.string().optional().describe('URL of the base Top 5% poster image'),
        })}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          topmateUrl: "topmate.io/mattisabigboouyyua",
          baseImageUrl: "https://res.cloudinary.com/topmate/image/upload/v1756984414/sharing_posters/Top_5___awoiny.jpg",
        }}
      />
      <Composition
        id="Top1Percent"
        component={Top1Percent}
        durationInFrames={1}
        fps={30}
        width={718}
        height={886}
        schema={z.object({
          profileImage: z.string().optional().describe('URL or path to the profile image'),
          topmateUrl: z.string().optional().describe('Topmate URL to display at the bottom'),
          baseImageUrl: z.string().optional().describe('URL of the base Top 1% poster image'),
        })}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          topmateUrl: "topmate.io/mattisabigboouyyua",
          baseImageUrl: "https://res.cloudinary.com/topmate/image/upload/v1756984414/sharing_posters/Top_1___mkcoq7.jpg",
        }}
      />
      <Composition
        id="Verified"
        component={Verified}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1197}
        schema={VerifiedSchema}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          userName: "Aishwarya Srinivasan",
          topmateUrl: "topmate.io/manipa",
        }}
      />
    </>
  );
}; 