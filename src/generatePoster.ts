import { bundle } from '@remotion/bundler';
import { getCompositions, renderStill } from '@remotion/renderer';
import path from 'path';

interface PosterConfig {
  testimonial: string;
  testimonialGiver: string;
  backgroundColor: string;
}

export async function generatePoster(config: PosterConfig): Promise<any> {
  // Bundle the video
  const bundled = await bundle(path.join(process.cwd(), 'src', 'index.ts'));

  // Get the compositions you have defined and select the the one you want to render
  const compositions = await getCompositions(bundled);
  const composition = compositions.find((c) => c.id === 'TestimonialPoster');

  if (!composition) {
    throw new Error('Could not find TestimonialPoster composition');
  }

  // Render the still image
  const buffer = await renderStill({
    composition,
    serveUrl: bundled,
    inputProps: {
      testimonial: config.testimonial,
      testimonialGiver: config.testimonialGiver,
      backgroundColor: config.backgroundColor,
    },
  });

  console.log(`Poster generated successfully!`);
  return buffer;
}

// Example usage:
// const posterBuffer = await generatePoster({
//   testimonial: "Amazing work and great communication throughout the project!",
//   testimonialGiver: "John Doe",
//   backgroundColor: "#E8B4B8"
// }); 