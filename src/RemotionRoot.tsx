import {
  Composition,
  continueRender,
  delayRender,
} from 'remotion';
import {TestimonialPoster} from './TestimonialPoster';
import {AnnouncementPoster} from './AnnouncementPoster';
import {PinkFloydPoster} from './PinkFloydPoster';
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
        id="AnnouncementPoster"
        component={AnnouncementPoster as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={1200}
        height={800}
        schema={z.object({
          // Profile Information
          profileImageUrl: z.string().optional().describe('URL for the profile image (optional)'),
          displayName: z.string().describe('The display name of the person'),
          userProfileLink: z.string().describe('The user profile link (e.g., topmate.io/username)'),
          
          // Content
          mainTitle: z.string().describe('The main title (e.g., Let\'s Connect)'),
          bulletPoints: z.array(z.string()).describe('Array of bullet points for services or offerings'),
          
          // Styling
          backgroundColor: z.string().describe('Background color of the poster'),
          contentBoxColor: z.string().describe('Color of the content boxes'),
          accentColor: z.string().describe('Accent color for highlights and borders'),
          textColor: z.string().describe('Primary text color'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image section'),
          showBulletPoints: z.boolean().optional().describe('Whether to show the bullet points section'),
          showCallToAction: z.boolean().optional().describe('Whether to show the call to action section'),
        })}
        defaultProps={{
          // Profile Information
          displayName: "Dr. Aditi Paul",
          userProfileLink: "topmate.io/draditipaul",
          
          // Content
          mainTitle: "Let's Connect",
          bulletPoints: [
            "30 min Clarity Call with Aditi Paul",
            "30 min Clarity Call with Aditi Paul",
            "30 min Clarity Call with Aditi Paul"
          ],
          
          // Styling - Exact colors from the Canva image
          backgroundColor: "#E74C3C", // Red background
          contentBoxColor: "#F5F0E8", // Light cream/beige
          accentColor: "#C0392B", // Darker red
          textColor: "#2C2C2C", // Dark text
          
          // Layout Options
          showProfileImage: true,
          showBulletPoints: true,
          showCallToAction: true
        }}
      />
      <Composition
        id="PinkFloydPoster"
        component={PinkFloydPoster as React.ComponentType<unknown> as React.ComponentType<Record<string, unknown>>}
        durationInFrames={1}
        fps={30}
        width={1200}
        height={800}
        schema={z.object({
          // Profile Information
          profileImageUrl: z.string().optional().describe('URL for the profile image (optional)'),
          displayName: z.string().optional().describe('The display name of the person'),
          userProfileLink: z.string().optional().describe('The user profile link (e.g., topmate.io/username)'),
          
          // Content
          mainTitle: z.string().optional().describe('The main title (e.g., My August Highlights)'),
          subtitle: z.string().optional().describe('The subtitle (e.g., on topmate)'),
          achievementText: z.string().optional().describe('Achievement description text'),
          
          // Styling
          backgroundColor: z.string().optional().describe('Background color of the poster'),
          accentColor: z.string().optional().describe('Accent color for highlights'),
          textColor: z.string().optional().describe('Primary text color'),
          
          // Layout Options
          showProfileImage: z.boolean().optional().describe('Whether to show the profile image section'),
          showFlowerBouquet: z.boolean().optional().describe('Whether to show the flower bouquet illustration'),
          showTopmateLogo: z.boolean().optional().describe('Whether to show the topmate logo'),
        })}
        defaultProps={{
          // Profile Information
          displayName: "Your Name",
          userProfileLink: "topmate.io/yourprofile",
          
          // Content
          mainTitle: "My August Highlights",
          subtitle: "on topmate",
          achievementText: "Got 5/5 rating on every booking",
          
          // Styling - Pink Floyd theme
          backgroundColor: "#f28cbb", // Pink from the original
          accentColor: "#141414", // Dark text
          textColor: "#141414", // Dark text
          
          // Layout Options
          showProfileImage: true,
          showFlowerBouquet: true,
          showTopmateLogo: true
        }}
      />
    </>
  );
}; 