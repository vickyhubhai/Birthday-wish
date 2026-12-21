/**
 * ============================================================================
 *  CENTRALIZED CONFIGURATION
 *  All customizable content lives here. Nothing content-related is hardcoded
 *  inside components. Edit this single file to personalise the whole app.
 * ============================================================================
 */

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
  title: string;
  kicker: string;
  /** accent colour used across the page */
  accent: string;
  /** optional handwritten note */
  note?: string;
  /** optional list of lines (tracklist / lyric lines / etc.) */
  lines?: string[];
  /** optional image used by the page */
  imageUrl?: string;
  /** optional date stamp */
  dateStamp?: string;
  /** optional sticker emojis */
  stickers?: string[];
}

export interface ChatMessage {
  id: number;
  text: string;
  time: string;
}

export interface AppConfig {
  recipientName: string;
  contactName: string;
  contactSubtitle: string;
  birthDate: string;
  birthdayHighlightDate: string;
  countdownTargetDate: string;
  skipCountdownDefault: boolean;
  ageTransition: { from: number; to: number };
  audio: {
    title: string;
    subtitle: string;
    url: string;
    coverImage: string;
  };
  greetingMessage: string;
  memories: Memory[];
  complimentPills: string[];
  vibeTags: string[];
  scrapbookPages: ScrapbookPage[];
  chatMessages: ChatMessage[];
  footerCredit: string;
}

const config: AppConfig = {
  recipientName: "Sweety",
  contactName: "Pipi",
  contactSubtitle: "My love ♥️",
  birthDate: "2004-08-05T00:00:00",
  birthdayHighlightDate: "Aug 5",
  countdownTargetDate: "2026-08-05T00:00:00",
  skipCountdownDefault: true,
  ageTransition: { from: 22, to: 23 },
  audio: {
    title: "Sweety Song",
    subtitle: "Birthday Playlist",
    url: "/audio/birthday-song.mp3",
    coverImage: "/images/cover.jpg",
  },
  greetingMessage:
    "Happy Birthday to the one who makes every ordinary day feel like a little piece of magic. " +
    "You are soft, you are bright, you are the kind of person people fall for without even trying. " +
    "This year I hope the universe is as generous with you as you are with everyone around you — " +
    "may your dreams get softer, your laughter get louder, and your heart stay exactly this full. " +
    "Here is to another trip around the sun, my love. Thank you for being you.",
  memories: [
    {
      id: 1,
      title: "Memory 1",
      caption: "The first hello that felt like déjà vu.",
      emoji: "☕",
      imageUrl: "/images/memory-1.jpg",
      date: "Aug 5, 2023",
    },
    {
      id: 2,
      title: "Memory 2",
      caption: "Rainy window, warm tea, endless stories.",
      emoji: "🌧️",
      imageUrl: "/images/memory-2.jpg",
      date: "Sep 12, 2023",
    },
    {
      id: 3,
      title: "Memory 3",
      caption: "You laughed so loud the whole café turned around.",
      emoji: "😂",
      imageUrl: "/images/memory-3.jpg",
      date: "Oct 3, 2023",
    },
    {
      id: 4,
      title: "Memory 4",
      caption: "Midnight drive with the windows down.",
      emoji: "🚗",
      imageUrl: "/images/memory-4.jpg",
      date: "Nov 19, 2023",
    },
    {
      id: 5,
      title: "Memory 5",
      caption: "The first snowfall we watched together.",
      emoji: "❄️",
      imageUrl: "/images/memory-5.jpg",
      date: "Dec 21, 2023",
    },
    {
      id: 6,
      title: "Memory 6",
      caption: "Festival lights dancing in your eyes.",
      emoji: "🎡",
      imageUrl: "/images/memory-6.jpg",
      date: "Jan 8, 2024",
    },
    {
      id: 7,
      title: "Memory 7",
      caption: "Pancakes at 2am, no regrets.",
      emoji: "🥞",
      imageUrl: "/images/memory-7.jpg",
      date: "Feb 14, 2024",
    },
    {
      id: 8,
      title: "Memory 8",
      caption: "The song we played until the sky turned pink.",
      emoji: "🎧",
      imageUrl: "/images/memory-8.jpg",
      date: "Mar 22, 2024",
    },
    {
      id: 9,
      title: "Memory 9",
      caption: "Your hand, always reaching for mine.",
      emoji: "🤍",
      imageUrl: "/images/memory-9.jpg",
      date: "Apr 30, 2024",
    },
    {
      id: 10,
      title: "Memory 10",
      caption: "That one trip we keep talking about.",
      emoji: "🧳",
      imageUrl: "/images/memory-10.svg",
      date: "May 18, 2024",
    },
    {
      id: 11,
      title: "Memory 11",
      caption: "Quiet evenings, loud hearts.",
      emoji: "🌙",
      imageUrl: "/images/memory-11.svg",
      date: "Jun 25, 2024",
    },
    {
      id: 12,
      title: "Memory 12",
      caption: "Every plan I make still starts with you.",
      emoji: "💫",
      imageUrl: "/images/memory-12.svg",
      date: "Jul 7, 2024",
    },
  ],
  complimentPills: [
    "Cutie 🥹",
    "Baddie 😎",
    "Pretty ✨",
    "My Love 🤍",
    "Sunshine ☀️",
    "Angel 🪽",
    "Beautiful 🌸",
    "Dream Girl 💫",
    "Queen 👑",
    "Always You 🫶",
  ],
  vibeTags: [
    "Baddie",
    "Angel",
    "Dreamgirl",
    "Sweetheart",
    "Icon",
    "Stunner",
    "Babe",
    "Darling",
    "Sunshine",
    "Queen",
    "Heartbreaker",
  ],
  scrapbookPages: [
    {
      id: "front-cover",
      title: "Front Cover",
      kicker: "A Sweety Production",
      accent: "#c2703f",
      note: "Hand-cut collage · issue no. 23",
      stickers: ["🌸", "🍒", "🪩", "📷"],
      imageUrl: "/images/memory-1.jpg",
      dateStamp: "AUG 5",
    },
    {
      id: "lyrics",
      title: "Lyrics",
      kicker: "tape insert · side A",
      accent: "#8b5e3c",
      note: "the song we keep on repeat",
      lines: [
        "it's you, it's always been you",
        "soft light, warm hands, slow hours",
        "every little thing you do",
        "turns a grey day into ours",
      ],
      stickers: ["🎵", "🎶"],
    },
    {
      id: "wine-tape",
      title: "Wine Tape",
      kicker: "held together with washi",
      accent: "#7d2233",
      note: "still sealed. still ours.",
      imageUrl: "/images/memory-6.jpg",
      dateStamp: "JUN 25",
    },
    {
      id: "frame",
      title: "Frame",
      kicker: "one good portrait",
      accent: "#8a6b3f",
      note: "the smile I keep on the fridge",
      imageUrl: "/images/memory-4.jpg",
      dateStamp: "AUG 5 '24",
    },
    {
      id: "recorder",
      title: "Recorder",
      kicker: "side A · 3:12",
      accent: "#3c4a55",
      note: "a voice note from a long drive",
      stickers: ["📼", "🎙️"],
    },
    {
      id: "disk",
      title: "Disk",
      kicker: "33⅓ rpm · tracklist",
      accent: "#1f1d1b",
      note: "our rotation",
      lines: [
        "A1 · Soft Light, Warm Hands",
        "A2 · Midnight Drive",
        "B1 · First Snow",
        "B2 · Pancakes at 2am",
        "B3 · Every Plan Starts With You",
      ],
    },
    {
      id: "old-paper",
      title: "Old Paper",
      kicker: "found in the back of a book",
      accent: "#9a6b3f",
      note: "a letter, worn at the folds",
    },
    {
      id: "back-cover",
      title: "Back Cover",
      kicker: "with love, always",
      accent: "#3a2f28",
      note: "issue no. 23 · made for one",
      stickers: ["💌", "🕊️"],
    },
  ],
  chatMessages: [
    {
      id: 1,
      text: "Good morning, birthday girl 🎂",
      time: "4:00 PM",
    },
    {
      id: 2,
      text: "I woke up smiling because today is YOUR day",
      time: "4:01 PM",
    },
    {
      id: 3,
      text: "Twenty-three looks ridiculous good on you",
      time: "4:02 PM",
    },
    {
      id: 4,
      text: "Keep being soft. Keep being loud when it's funny. Keep being you 🤍",
      time: "4:03 PM",
    },
    {
      id: 5,
      text: "Happy Birthday, my love. Here's to another trip around the sun ✨",
      time: "4:04 PM",
    },
  ],
  footerCredit: "Made with love by Pipi · for Sweety",
};

export default config;
