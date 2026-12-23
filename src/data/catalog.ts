export interface ServicePackage {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  description: string;
  price: number;
  duration: string;
  turnaround: string;
  features: string[];
  accent: 'coral' | 'violet' | 'teal' | 'amber';
}

export interface OrderAddon {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface AnimationStyle {
  id: string;
  name: string;
  audience: string;
  description: string;
  emoji: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PACKAGES: ServicePackage[] = [
  {
    id: 'living-sketch',
    name: 'Living Drawing',
    tagline: 'The perfect first taste of magic',
    description:
      "We bring a single drawing or photo to life as a short, fully animated scene with music and sound effects.",
    price: 49,
    duration: '15–30 seconds',
    turnaround: '2–3 business days',
    features: [
      'Animation of 1 drawing or photo',
      'Background music and sound effects',
      'Full HD 1080p video',
      'Delivered by email',
    ],
    accent: 'teal',
  },
  {
    id: 'mini-cartoon',
    name: 'Mini Cartoon',
    badge: 'Most popular gift',
    tagline: "A real story, written by your kid",
    description:
      'A colorful short cartoon based on your sketches, photos and story idea, complete with voices, music and credits.',
    price: 129,
    duration: '1–2 minutes',
    turnaround: '3–5 business days',
    features: [
      'Up to 3 characters from photos or drawings',
      'Script built around your story',
      'Character voices and sound design',
      '1 free round of revisions',
    ],
    accent: 'coral',
  },
  {
    id: '3d-adventure',
    name: 'Movie-Style 3D Adventure',
    badge: 'Premium 4K',
    tagline: 'Big-screen animation, starring your child',
    description:
      'Your child becomes the hero of a cinematic 3D cartoon with feature-film lighting, rich worlds and special effects.',
    price: 229,
    duration: '1.5–3 minutes',
    turnaround: '4–6 business days',
    features: [
      '3D hero with true likeness',
      'Detailed worlds and visual effects',
      '4K Ultra HD video with credits',
      '2 free rounds of revisions',
    ],
    accent: 'violet',
  },
  {
    id: 'birthday-clip',
    name: 'Birthday & Holiday Clip',
    tagline: 'For birthdays and special days',
    description:
      'A bright, upbeat animated greeting featuring favorite characters, family photos and a personal message.',
    price: 89,
    duration: '45–90 seconds',
    turnaround: '2–4 business days',
    features: [
      'Your photos and a personalized greeting',
      'Pick a theme: space, anime, fairytale and more',
      'Fun music and animated titles',
      'Ready for TV, tablet and phone',
    ],
    accent: 'amber',
  },
];

export const ADDONS: OrderAddon[] = [
  {
    id: 'express-48h',
    name: '48-hour rush delivery',
    description: 'Priority production when the big day is right around the corner',
    price: 39,
  },
  {
    id: 'vertical-cut',
    name: 'Vertical cut (Reels / Shorts / TikTok)',
    description: 'An extra 9:16 edit for sharing with family and on social media',
    price: 19,
  },
  {
    id: 'extra-hero',
    name: 'Extra character (friend, sibling or pet)',
    description: 'We add one more hero to the story from a photo or drawing',
    price: 25,
  },
];

export const STYLES: AnimationStyle[] = [
  {
    id: '2d-storybook',
    name: '2D Storybook',
    audience: 'Ages 3–10',
    description: 'Warm, hand-painted storybook look with soft colors and a cozy feel.',
    emoji: '🎨',
  },
  {
    id: '3d-cinema',
    name: '3D Cinematic',
    audience: 'Ages 4–14',
    description: 'Feature-film style 3D characters, rich lighting and expressive faces.',
    emoji: '🎬',
  },
  {
    id: 'anime-comic',
    name: 'Anime / Comic',
    audience: 'Teens 10–17',
    description: 'Dynamic action, bold effects and striking graphic style.',
    emoji: '⚡',
  },
  {
    id: 'clay-stopmotion',
    name: 'Claymation',
    audience: 'All ages',
    description: 'Handcrafted clay texture with a charming stop-motion feel.',
    emoji: '🧸',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does the process work?',
    answer:
      "Pick a package, upload your child's drawings or photos (or simply describe the story) and pay securely online. Our producers and animators create the cartoon using our studio's in-house production pipeline, then email you a private high-resolution download link.",
  },
  {
    question: 'What files can I upload?',
    answer:
      "We accept JPG, PNG, HEIC, WEBP and PDF files. A scan works great, and so does a clear phone photo of the drawing. No drawings? A short written description and a couple of photos of your child are enough.",
  },
  {
    question: 'How long does it take?',
    answer:
      'Typical turnaround is 2 to 5 business days depending on the package and story complexity. Need it sooner? Add 48-hour rush delivery at checkout.',
  },
  {
    question: "Are my child's photos safe with you?",
    answer:
      "Yes. Your files are used only to produce your order, stored privately, and never shown in our portfolio without your written permission. We handle children's information in line with COPPA, and you can ask us to delete your files at any time.",
  },
  {
    question: 'How does payment work?',
    answer:
      'You pay upfront when you place your order. We accept all major credit and debit cards (Visa, Mastercard, American Express, Discover), Apple Pay, Google Pay and PayPal. You will receive a receipt and order number by email right away, and production starts immediately.',
  },
  {
    question: 'Is this only for little kids, or for teens too?',
    answer:
      'Teens love it too! For ages 10–17 we often create anime and comic-style videos, game-style trailers, or bring their own sketchbook characters to life.',
  },
  {
    question: "What if we'd like changes to the finished cartoon?",
    answer:
      'Mini Cartoon and Movie-Style 3D Adventure include free revision rounds within 7 days of delivery. We will adjust details, titles or voices until your family loves the result. If something is not right, our Refund Policy has you covered.',
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
