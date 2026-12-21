export interface Memory {
  id: number;
  title: string;
  caption: string;
  emoji: string;
  imageUrl: string;
  date: string;
}

export interface ScrapbookPage {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  stickers?: string[];
  lines?: string[];
  highlight?: string;
  note?: string;
  date?: string;
  caption?: string;
  duration?: string;
  tracks?: string[];
  letter?: string;
  signature?: string;
  seal?: string;
  stamp?: string;
  footer: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  timestamp: string;
}

export interface BirthdayConfig {
  recipientName: string;
  contactName: string;
  contactSubtitle: string;
  birthDate: string;
  birthdayHighlightDate: string;
  countdownTargetDate: string;
  skipCountdownDefault: boolean;
  ageTransition: { from: number; to: number };
  audio: { title: string; subtitle: string; url: string; fallbackUrl: string; coverImage: string; alternateCoverImage: string };
  greetingMessage: string;
  memories: Memory[];
  complimentPills: string[];
  vibeTags: string[];
  scrapbookPages: ScrapbookPage[];
  chatMessages: ChatMessage[];
  chatFooterCredit: string;
  ui: Record<string, string | string[]>;
}

declare const config: BirthdayConfig;
export default config;
