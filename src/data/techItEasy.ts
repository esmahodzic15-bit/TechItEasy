import type { CategoryItem, TutorialItem, Volunteer } from "../types";

export const CATEGORIES: CategoryItem[] = [
  { icon: "01", name: "Mobile phones", description: "Apps, calls and settings" },
  { icon: "02", name: "Computers", description: "Files, programs and Windows" },
  { icon: "03", name: "Internet & Wi-Fi", description: "Connecting to the internet" },
  { icon: "04", name: "Email", description: "Messages and attachments" },
  { icon: "05", name: "Social media", description: "Facebook, Viber and WhatsApp" },
  { icon: "06", name: "Video calls", description: "Talk to family and friends" },
  { icon: "07", name: "Device settings", description: "Text size, sound and accessibility" },
  { icon: "08", name: "Online safety", description: "Recognize suspicious messages" },
];

export const SEED_VOLUNTEERS: Volunteer[] = [
  {
    id: "demo1",
    name: "Amir (demo)",
    phone: "",
    skills: ["Mobile phones", "Internet & Wi-Fi"],
    availability: "Weekdays",
    city: "Sarajevo",
    status: "approved",
    available: true,
    demo: true,
  },
  {
    id: "demo2",
    name: "Sara (demo)",
    phone: "",
    skills: ["Computers", "Email", "Device settings"],
    availability: "Flexible",
    city: "Zenica",
    status: "approved",
    available: true,
    demo: true,
  },
  {
    id: "demo3",
    name: "Lejla (demo)",
    phone: "",
    skills: ["Social media", "Video calls", "Online safety"],
    availability: "Weekends",
    city: "Sarajevo",
    status: "approved",
    available: false,
    demo: true,
  },
];

export const TUTORIALS: TutorialItem[] = [
  {
    title: "Connect to Wi-Fi",
    steps: [
      "Open Settings on your phone.",
      "Choose Wi-Fi or Network & Internet.",
      "Turn Wi-Fi on and choose your network.",
      "Enter your Wi-Fi password and tap Connect.",
    ],
  },
  {
    title: "Increase text size",
    steps: [
      "Open Settings.",
      "Choose Display or Accessibility.",
      "Find Font size or Text size.",
      "Move the slider until text is comfortable to read.",
    ],
  },
  {
    title: "Make a video call",
    steps: [
      "Open your messaging application.",
      "Choose the person you want to call.",
      "Tap the video camera icon.",
      "Allow camera and microphone access if requested.",
    ],
  },
  {
    title: "Recognize suspicious messages",
    steps: [
      "Be cautious of unexpected links and urgent requests.",
      "Do not share passwords or verification codes.",
      "Contact the organization using its official contact details.",
      "Ask a trusted person for help if unsure.",
    ],
  },
  {
    title: "Send an email",
    steps: [
      "Open your email application.",
      "Tap Compose or New message.",
      "Enter the recipient, subject and message.",
      "Check the address and tap Send.",
    ],
  },
];

export function sanitizePhone(value: string): string {
    let result = "";

    for (const char of value) {
        if ((char >= "0" && char <= "9") || char === "+") {
            result += char;
        }
    }

    return result;
}

export function isValidPhone(value: string): boolean {
    let digits = 0;

    for (const char of value) {
        if (char >= "0" && char <= "9") {
            digits++;
        }
    }

    return digits >= 7;
}