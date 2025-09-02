# 🎨 Enhanced Announcement Poster

A modern, professional announcement poster generator built with Remotion and inspired by Canva design principles.

## ✨ Features

### 🎯 **Modern Design System**
- **Professional Typography**: Uses Inter font family for headers and Georgia for body text
- **Dynamic Font Sizing**: Automatically adjusts font sizes based on content length
- **Enhanced Visual Hierarchy**: Clear distinction between title, subtitle, and content
- **Responsive Layout**: Optimized for 1080x1080 social media formats

### 🎨 **Visual Enhancements**
- **Gradient Backgrounds**: Subtle gradients with customizable colors
- **Glassmorphism Effects**: Semi-transparent content areas with backdrop blur
- **Animated Patterns**: Subtle animated background patterns
- **Enhanced Shadows**: Professional drop shadows and depth
- **Border Accents**: Subtle borders with accent color integration

### 🚀 **Animation System**
- **Spring Animations**: Smooth, physics-based entrance animations
- **Staggered Timing**: Elements appear in sequence for better visual flow
- **Performance Optimized**: Efficient animation calculations
- **Customizable Delays**: Adjustable timing for different elements

## 🛠️ Usage

### 1. **Preview Mode**
```bash
npm run start
```
This launches the Remotion preview server where you can see your poster in real-time.

### 2. **Generate Single Poster**
```bash
npx remotion render src/index.ts AnnouncementPoster out/my-poster.png --image-format=png --props='{"title":"My Title","subtitle":"My Subtitle","announcement":"My content","backgroundColor":"#1E293B","accentColor":"#3B82F6","textColor":"#FFFFFF"}'
```

### 3. **Generate Multiple Posters**
```bash
npm run build:announcement
```
This generates 4 pre-configured example posters with different themes.

## 🎨 Customization Options

### **Props Schema**
```typescript
interface AnnouncementPosterProps {
  title?: string;           // Main announcement title
  subtitle?: string;        // Supporting subtitle
  announcement?: string;    // Main content text
  backgroundColor?: string; // Primary background color
  accentColor?: string;     // Accent color for highlights
  textColor?: string;       // Primary text color
}
```

### **Color Schemes**
The component comes with several pre-built color schemes:

#### **Professional Blue** (Default)
- `backgroundColor`: `#1E293B` (Dark slate)
- `accentColor`: `#3B82F6` (Bright blue)
- `textColor`: `#FFFFFF` (White)

#### **Success Green**
- `backgroundColor`: `#059669` (Dark green)
- `accentColor`: `#10B981` (Bright green)
- `textColor`: `#FFFFFF` (White)

#### **Creative Purple**
- `backgroundColor`: `#7C3AED` (Dark purple)
- `accentColor`: `#A855F7` (Bright purple)
- `textColor`: `#FFFFFF` (White)

#### **Bold Red**
- `backgroundColor`: `#DC2626` (Dark red)
- `accentColor`: `#EF4444` (Bright red)
- `textColor`: `#FFFFFF` (White)

## 📱 Output Formats

- **Dimensions**: 1080x1080 pixels (Instagram square format)
- **Format**: PNG with transparency support
- **Quality**: High-resolution for print and digital use
- **Optimization**: Optimized for social media platforms

## 🔧 Technical Details

### **Font Scaling Algorithm**
The component automatically calculates optimal font sizes based on content length:

- **Title**: 56px - 32px (depending on length)
- **Subtitle**: 28px - 20px (depending on length)  
- **Content**: 32px - 20px (depending on length)

### **Animation Timing**
- **Title**: Appears at frame 0
- **Subtitle**: Appears at frame 15
- **Content**: Appears at frame 30
- **Logo**: Appears at frame 45

### **Performance Features**
- **Efficient Rendering**: Optimized for single-frame output
- **Memory Management**: Minimal memory footprint
- **Fast Generation**: Quick poster generation times

## 📁 File Structure

```
src/
├── AnnouncementPoster.tsx    # Main component
├── RemotionRoot.tsx          # Composition configuration
└── index.ts                  # Entry point

scripts/
└── generate-announcement-poster.js  # Generation script

out/                          # Generated posters (created automatically)
```

## 🎯 Best Practices

### **Content Guidelines**
- **Title**: Keep under 80 characters for optimal readability
- **Subtitle**: Use 40-60 characters for best visual balance
- **Announcement**: Aim for 100-300 characters for content depth

### **Color Selection**
- Use high contrast between background and text
- Ensure accent colors complement the main background
- Test colors for accessibility and readability

### **Typography Tips**
- Avoid extremely long titles or content
- Use proper punctuation and spacing
- Consider the visual weight of different text elements

## 🚀 Future Enhancements

- [ ] Multiple layout variations
- [ ] Custom font upload support
- [ ] Template library
- [ ] Batch processing
- [ ] Social media optimization presets
- [ ] Print-ready output formats

## 🤝 Contributing

Feel free to contribute improvements to the design system, add new color schemes, or enhance the animation system!

## 📄 License

MIT License - see LICENSE.md for details
