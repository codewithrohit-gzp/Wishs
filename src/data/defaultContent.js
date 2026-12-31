import { placeholders, music } from "./assets.js";

export default {
  recipient: "Vaani",
  welcomeName: "Riya, Meri Pyari si Madam ji",
  sender: "Yours Always rohit",
  welcome: "Something Special Is Waiting For You...",
  heading: "Happy New Year 2027, Vaani(Riya.) ❤️",
  subtitle: "Another year, another thousand reasons to love you.",
  message:
    "Thank you for being a beautiful part of my life. Every moment with you becomes a memory I want to keep forever. I don't know what the future holds, but I hope we continue to grow, smile, understand and support each other. My only wish is that the coming year brings happiness, peace and countless beautiful moments into our lives.",
  letter:
    "If you are reading this, I wanted you to know something I don't say often enough: you make ordinary days feel like something worth remembering.\n\nThank you for your patience, your laughter and the small things you do without noticing. Here is to 2027, and to choosing each other in it.",
  finalTitle: "New Year, New Memories, Same Special Person ❤️",
  finalText:
    "Whatever this year brings, I hope we keep choosing kindness, understanding and happiness together.",
  memories: placeholders.map((src, i) => ({
    id: "m" + i,
    src,
    caption: [
      "Where it began",
      "That evening",
      "Our laughter",
      "Quiet moments",
      "Little adventures",
      "Many more to come",
    ][i],
  })),
  reasons: [
    { title: "Your Beautiful Smile", text: "It turns a hard day soft." },
    {
      title: "Your Caring Nature",
      text: "You notice what others miss ",
    },
    { title: "Your Presence", text: "Everything feels calmer beside you." },
    { title: "Your Little Things", text: "The tiny habits I quietly adore." },
    {
      title: "The Happiness You Bring",
      text: "It stays long after you leave the room.",
    },
    { title: "Every Memory With You", text: "Each one is a favourite." },
  ],
  wishes: [
    { title: "Happiness", text: "Days that make you smile for no reason." },
    { title: "Good Health", text: "Energy, rest and strength all year." },
    { title: "Success", text: "Every dream you work for, a step closer." },
    { title: "Peace", text: "A calm mind and a light heart." },
    { title: "Togetherness", text: "More time side by side." },
    { title: "Endless Smiles", text: "Too many to count." },
  ],
  music,
  musicName: "Original melody",
  animations: true,
  theme: { bg: "#07040f", purple: "#2a0f45", rose: "#ff6f9f", gold: "#f4cf85" },
  sections: {
    hero: true,
    countdown: true,
    message: true,
    gallery: true,
    reasons: true,
    surprise: true,
    wishes: true,
    final: true,
  },
  locked: false,
};
