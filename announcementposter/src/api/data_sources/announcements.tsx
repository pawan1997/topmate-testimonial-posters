import React from "react";
import { Button, Columns, Rows, Text, Title } from "@canva/app-ui-kit";
import { addNativeElement } from "@canva/design";
import { DataSourceHandler } from "../data_source";
import { AnnouncementConfig, AnnouncementData } from "./announcement_types";

/**
 * Announcement poster data source configuration
 */
export interface AnnouncementConfig {
  schema: "announcement_poster";
  title: string;
  subtitle: string;
  content: string;
  speakerName: string;
  speakerTitle?: string;
  speakerImage?: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  callToAction: string;
  ctaUrl: string;
  template: "professional" | "modern" | "minimal" | "bold";
}

/**
 * Announcement data structure
 */
export interface AnnouncementData {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  speakerName: string;
  speakerTitle?: string;
  speakerImage?: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  callToAction: string;
  ctaUrl: string;
  template: string;
  createdAt: string;
}

/**
 * Default announcement configuration
 */
const defaultAnnouncementConfig: AnnouncementConfig = {
  schema: "announcement_poster",
  title: "Let's Connect",
  subtitle: "30 min Clarity Call",
  content: "Book a personalized session to discuss your goals and challenges.",
  speakerName: "Dr. Aditi Paul",
  speakerTitle: "Professional Consultant",
  backgroundColor: "#DC2626", // Red background
  textColor: "#000000", // Black text
  accentColor: "#F5F5F5", // Light accent
  callToAction: "Book Now",
  ctaUrl: "topmate.io/draditipaul",
  template: "professional"
};

/**
 * Generate announcement poster data
 */
const generateAnnouncementData = (config: AnnouncementConfig): AnnouncementData[] => {
  return [{
    id: `announcement_${Date.now()}`,
    title: config.title,
    subtitle: config.subtitle,
    content: config.content,
    speakerName: config.speakerName,
    speakerTitle: config.speakerTitle,
    speakerImage: config.speakerImage,
    backgroundColor: config.backgroundColor,
    textColor: config.textColor,
    accentColor: config.accentColor,
    callToAction: config.callToAction,
    ctaUrl: config.ctaUrl,
    template: config.template,
    createdAt: new Date().toISOString()
  }];
};

/**
 * Selection page component for announcement posters
 */
const AnnouncementSelectionPage = () => (
  <Rows spacing="2u">
    <Title size="medium">Announcement Posters</Title>
    <Text>
      Create professional announcement posters for events, calls, and promotions.
      Customize templates with your content, colors, and branding.
    </Text>
    <Columns spacing="2u">
      <div style={{ 
        backgroundColor: "#DC2626", 
        borderRadius: "8px", 
        padding: "16px",
        color: "white",
        textAlign: "center"
      }}>
        <Text size="small" tone="secondary">Professional Template</Text>
        <Title size="small">Speaker Call</Title>
      </div>
      <div style={{ 
        backgroundColor: "#3B82F6", 
        borderRadius: "8px", 
        padding: "16px",
        color: "white",
        textAlign: "center"
      }}>
        <Text size="small" tone="secondary">Modern Template</Text>
        <Title size="small">Event Announcement</Title>
      </div>
    </Columns>
  </Rows>
);

/**
 * Configuration page component for announcement posters
 */
const AnnouncementConfigPage = (config: AnnouncementConfig) => {
  const [currentConfig, setCurrentConfig] = React.useState<AnnouncementConfig>(config);

  const handleGeneratePoster = async () => {
    try {
      // Create the poster elements
      const posterElements = await createAnnouncementPoster(currentConfig);
      
      // Add elements to the design
      for (const element of posterElements) {
        await addNativeElement(element);
      }
    } catch (error) {
      console.error("Error generating poster:", error);
    }
  };

  return (
    <Rows spacing="3u">
      <Title size="medium">Configure Your Announcement Poster</Title>
      
      <Rows spacing="2u">
        <Text size="small" tone="secondary">Basic Information</Text>
        <input
          type="text"
          placeholder="Title (e.g., Let's Connect)"
          value={currentConfig.title}
          onChange={(e) => setCurrentConfig({...currentConfig, title: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Subtitle (e.g., 30 min Clarity Call)"
          value={currentConfig.subtitle}
          onChange={(e) => setCurrentConfig({...currentConfig, subtitle: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="Content description"
          value={currentConfig.content}
          onChange={(e) => setCurrentConfig({...currentConfig, content: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", minHeight: "60px" }}
        />
      </Rows>

      <Rows spacing="2u">
        <Text size="small" tone="secondary">Speaker Information</Text>
        <input
          type="text"
          placeholder="Speaker Name (e.g., Dr. Aditi Paul)"
          value={currentConfig.speakerName}
          onChange={(e) => setCurrentConfig({...currentConfig, speakerName: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Speaker Title (optional)"
          value={currentConfig.speakerTitle || ""}
          onChange={(e) => setCurrentConfig({...currentConfig, speakerTitle: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
      </Rows>

      <Rows spacing="2u">
        <Text size="small" tone="secondary">Call to Action</Text>
        <input
          type="text"
          placeholder="CTA Text (e.g., Book Now)"
          value={currentConfig.callToAction}
          onChange={(e) => setCurrentConfig({...currentConfig, callToAction: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="CTA URL (e.g., topmate.io/draditipaul)"
          value={currentConfig.ctaUrl}
          onChange={(e) => setCurrentConfig({...currentConfig, ctaUrl: e.target.value})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
      </Rows>

      <Rows spacing="2u">
        <Text size="small" tone="secondary">Design</Text>
        <select
          value={currentConfig.template}
          onChange={(e) => setCurrentConfig({...currentConfig, template: e.target.value as any})}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="professional">Professional</option>
          <option value="modern">Modern</option>
          <option value="minimal">Minimal</option>
          <option value="bold">Bold</option>
        </select>
        
        <Columns spacing="1u">
          <div>
            <Text size="small">Background Color</Text>
            <input
              type="color"
              value={currentConfig.backgroundColor}
              onChange={(e) => setCurrentConfig({...currentConfig, backgroundColor: e.target.value})}
              style={{ width: "100%", height: "40px", border: "none", borderRadius: "4px" }}
            />
          </div>
          <div>
            <Text size="small">Text Color</Text>
            <input
              type="color"
              value={currentConfig.textColor}
              onChange={(e) => setCurrentConfig({...currentConfig, textColor: e.target.value})}
              style={{ width: "100%", height: "40px", border: "none", borderRadius: "4px" }}
            />
          </div>
          <div>
            <Text size="small">Accent Color</Text>
            <input
              type="color"
              value={currentConfig.accentColor}
              onChange={(e) => setCurrentConfig({...currentConfig, accentColor: e.target.value})}
              style={{ width: "100%", height: "40px", border: "none", borderRadius: "4px" }}
            />
          </div>
        </Columns>
      </Rows>

      <Button
        variant="primary"
        onClick={handleGeneratePoster}
        stretch
      >
        Generate Announcement Poster
      </Button>
    </Rows>
  );
};

/**
 * Create announcement poster elements - Dr. Aditi Paul style
 */
const createAnnouncementPoster = async (config: AnnouncementConfig) => {
  const elements = [];

  // Create main background rectangle (red background)
  elements.push({
    type: "RECTANGLE",
    width: 1080,
    height: 1080,
    x: 0,
    y: 0,
    fill: {
      color: config.backgroundColor
    }
  });

  // Create left panel (speaker info panel)
  elements.push({
    type: "RECTANGLE",
    width: 400,
    height: 900,
    x: 50,
    y: 90,
    fill: {
      color: config.accentColor
    },
    cornerRadius: 20
  });

  // Create right top panel (main content)
  elements.push({
    type: "RECTANGLE",
    width: 500,
    height: 200,
    x: 500,
    y: 200,
    fill: {
      color: config.accentColor
    },
    cornerRadius: 20
  });

  // Create right bottom panel (CTA)
  elements.push({
    type: "RECTANGLE",
    width: 500,
    height: 100,
    x: 500,
    y: 450,
    fill: {
      color: config.accentColor
    },
    cornerRadius: 20
  });

  // Add main title "Let's Connect"
  elements.push({
    type: "TEXT",
    text: config.title,
    fontSize: 56,
    fontWeight: "bold",
    color: config.textColor,
    x: 520,
    y: 220,
    width: 460
  });

  // Add subtitle
  elements.push({
    type: "TEXT",
    text: config.subtitle,
    fontSize: 36,
    fontWeight: "bold",
    color: config.textColor,
    x: 520,
    y: 290,
    width: 460
  });

  // Add speaker name in left panel
  elements.push({
    type: "TEXT",
    text: config.speakerName,
    fontSize: 42,
    fontWeight: "bold",
    color: config.textColor,
    x: 80,
    y: 800,
    width: 340
  });

  // Add speaker title if provided
  if (config.speakerTitle) {
    elements.push({
      type: "TEXT",
      text: config.speakerTitle,
      fontSize: 24,
      color: config.textColor,
      x: 80,
      y: 850,
      width: 340
    });
  }

  // Create CTA button background (red)
  elements.push({
    type: "RECTANGLE",
    width: 460,
    height: 60,
    x: 520,
    y: 470,
    fill: {
      color: config.backgroundColor
    },
    cornerRadius: 30
  });

  // Add CTA URL text
  elements.push({
    type: "TEXT",
    text: config.ctaUrl,
    fontSize: 18,
    color: "#FFFFFF",
    x: 540,
    y: 490,
    width: 420
  });

  // Add Topmate logo placeholder (heart icon)
  elements.push({
    type: "TEXT",
    text: "❤️",
    fontSize: 24,
    x: 520,
    y: 480,
    width: 30
  });

  return elements;
};

/**
 * Fetch announcement data (generates data based on configuration)
 */
const fetchAnnouncementData = async (
  config: AnnouncementConfig,
  authToken: string,
  rowLimit: number,
  signal: AbortSignal | undefined
): Promise<AnnouncementData[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return generateAnnouncementData(config);
};

/**
 * Data table columns for announcement data
 */
const announcementColumns = [
  {
    key: "title" as keyof AnnouncementData,
    title: "Title",
    type: "string" as const,
  },
  {
    key: "subtitle" as keyof AnnouncementData,
    title: "Subtitle", 
    type: "string" as const,
  },
  {
    key: "speakerName" as keyof AnnouncementData,
    title: "Speaker",
    type: "string" as const,
  },
  {
    key: "callToAction" as keyof AnnouncementData,
    title: "Call to Action",
    type: "string" as const,
  },
  {
    key: "template" as keyof AnnouncementData,
    title: "Template",
    type: "string" as const,
  },
];

/**
 * Announcement poster data source handler
 */
export const announcementSource = new DataSourceHandler(
  defaultAnnouncementConfig,
  announcementColumns,
  fetchAnnouncementData,
  AnnouncementSelectionPage,
  AnnouncementConfigPage
);
