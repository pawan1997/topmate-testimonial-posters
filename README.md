# Topmate Testimonial Posters

A Remotion template for generating automated testimonial posters for Topmate users. This open-source solution replaces high-cost tools with a self-hosted alternative.

## Features

- 🎨 **Dynamic Content**: Customizable testimonial text and giver name
- 🎨 **Theme Integration**: Background color derived from user's Topmate theme
- 📱 **Responsive Design**: Dynamic font sizing for optimal text fit
- 🖼️ **PNG Export**: High-quality poster generation
- ⚡ **Interactive UI**: Edit props directly in Remotion Studio
- 🏷️ **Brand Integration**: Topmate logo and styling

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd postersonremotion

# Install dependencies
npm install

# Start the development server
npm start
```

The Remotion Studio will open at `http://localhost:3000` (or the next available port).

## Usage

### Interactive Development

1. Run `npm start` to open Remotion Studio
2. Edit the props in the right panel:
   - **testimonial**: The testimonial text content
   - **testimonialGiver**: Name of the person giving the testimonial
   - **backgroundColor**: Background color (hex code, e.g., "#E8B4B8")
3. Preview changes in real-time
4. Export PNG using the export button

### Command Line Generation

Generate a poster from the command line:

```bash
# Generate a single poster
npm run build:poster

# Or use the CLI script
node scripts/generate-poster.js
```

### Programmatic API

Use the programmatic API for integration:

```javascript
import { generatePoster } from './src/generatePoster';

const posterBuffer = await generatePoster({
  testimonial: "Amazing service! Highly recommended.",
  testimonialGiver: "John Doe",
  backgroundColor: "#E8B4B8"
});
```

## Project Structure

```
postersonremotion/
├── assets/                 # Static assets (logos, images)
│   └── topmatelogo.svg
├── src/                   # Source code
│   ├── TestimonialPoster.tsx  # Main poster component
│   ├── RemotionRoot.tsx       # Remotion composition setup
│   ├── generatePoster.ts      # Programmatic API
│   └── index.ts              # Entry point
├── scripts/               # CLI scripts
│   └── generate-poster.js
├── examples/              # Example usage
│   └── generate-example.js
├── package.json
├── tsconfig.json
├── remotion.config.ts
└── README.md
```

## Configuration

### Remotion Config (`remotion.config.ts`)

```typescript
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
```

### TypeScript Config (`tsconfig.json`)

Optimized for Remotion development with strict type checking.

## Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build video output
- `npm run build:poster` - Build PNG poster
- `npm run upgrade` - Upgrade Remotion
- `npm run clean` - Clean and reinstall dependencies

### Adding New Features

1. **New Props**: Add to `TestimonialPosterProps` interface in `src/TestimonialPoster.tsx`
2. **Schema Updates**: Update the Zod schema in `src/RemotionRoot.tsx`
3. **Styling**: Modify the inline styles in the component

### Customization

The poster design can be customized by modifying:

- **Layout**: Adjust flex properties and positioning in `TestimonialPoster.tsx`
- **Typography**: Modify font sizes, line heights, and text clipping
- **Colors**: Update the color scheme and background handling
- **Logo**: Replace `assets/topmatelogo.svg` with your own logo

## Integration

### Topmate Integration

This template is designed for Topmate's testimonial system:

1. **Theme Colors**: Extract user's theme color from Topmate profile
2. **Content**: Use testimonial data from Topmate's database
3. **Automation**: Trigger poster generation on new testimonial submission

### API Integration

```javascript
// Example: Generate poster for new testimonial
const posterData = {
  testimonial: testimonialData.content,
  testimonialGiver: testimonialData.giverName,
  backgroundColor: userProfile.themeColor
};

const posterBuffer = await generatePoster(posterData);
// Save or serve the poster
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**: Remotion will automatically find the next available port
2. **Build Errors**: Run `npm run clean` to reset dependencies
3. **Content Not Showing**: Check that props are properly passed and have default values

### Performance

- **Large Testimonials**: Dynamic font sizing automatically adjusts for longer text
- **High-Quality Output**: PNG export maintains quality for social media sharing
- **Fast Development**: Hot reloading for quick iteration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with `npm start`
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions:
- Check the [Remotion documentation](https://www.remotion.dev/)
- Review the troubleshooting section above
- Open an issue in this repository 