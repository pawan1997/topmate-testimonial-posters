/**
 * Type definitions for announcement poster data source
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

export type AnnouncementTemplate = "professional" | "modern" | "minimal" | "bold";

export interface PosterElement {
  type: "RECTANGLE" | "TEXT" | "IMAGE";
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  fill?: {
    color: string;
  };
  cornerRadius?: number;
  text?: string;
  fontSize?: number;
  fontWeight?: "normal" | "bold";
  color?: string;
  src?: string;
}

