import {
  Composition,
  continueRender,
  delayRender,
} from 'remotion';
import {TestimonialPoster} from './TestimonialPoster';
import {NewLaunch} from './NewLaunch';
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
        id="NewLaunch"
        component={NewLaunch}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={720}
        schema={z.object({
          profileImage: z.string().optional().describe('URL or path to the profile image'),
          displayName: z.string().optional().describe('Name to display below the profile image'),
          baseImageUrl: z.string().optional().describe('URL of the base New Launch poster image'),
        })}
        defaultProps={{
          profileImage: "placeholder-profile.png",
          displayName: "Niharika Singh",
          baseImageUrl: "https://res.cloudinary.com/topmate/image/upload/v1756983509/sharing_posters/New_Launch_2_oetgea.jpg",
        }}
      />
    </>
  );
}; 