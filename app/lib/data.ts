export type Artwork = {
  id: string;
  title: string;
  mood: string;
  imageSrc: string;
  tag?: string;
};

export const artworks: Artwork[] = [
  {
    id: 'velvet-dawn',
    title: 'Velvet Dawn',
    mood: 'Soft light, quiet power, and a blush horizon.',
    imageSrc: '/img/1.jpg',
    tag: 'Future-ready for e-commerce',
  },
  {
    id: 'lavender-silence',
    title: 'Lavender Silence',
    mood: 'A calm breath between movement and meaning.',
    imageSrc: '/img/2.jpg',
    tag: 'Future-ready for e-commerce',
  },
  {
    id: 'gilded-memory',
    title: 'Gilded Memory',
    mood: 'Warm highlights over charcoal depth — elegant, emotional.',
    imageSrc: '/img/3.jpg',
    tag: 'Future-ready for e-commerce',
  },
  {
    id: 'ivory-pulse',
    title: 'Ivory Pulse',
    mood: 'Minimal texture with a soft, feminine strength.',
    imageSrc: '/img/4.jpg',
    tag: 'Future-ready for e-commerce',
  },
  {
    id: 'muse-in-motion',
    title: 'Muse in Motion',
    mood: 'Expressive brushwork with boutique-gallery restraint.',
    imageSrc: '/img/5.jpg',
    tag: 'Future-ready for e-commerce',
  },
  {
    id: 'rose-gold-reverie',
    title: 'Rose-Gold Reverie',
    mood: 'A subtle glow that feels like a secret kept in color.',
    imageSrc: '/img/6.jpg',
    tag: 'Future-ready for e-commerce',
  },
];

export const featured = [
  {
    id: 'where-emotions-begin',
    title: 'Where Emotions Begin',
    note: 'Signature piece · premium series',
    imageSrc: '/img/3.jpg',
  },
  {
    id: 'modern-muse',
    title: 'Modern Muse',
    note: 'Collector favorite · limited concept',
    imageSrc: '/img/4.jpg',
  },
  {
    id: 'calm-then-brave',
    title: 'Calm, Then Brave',
    note: 'Boutique edition · story-led canvas',
    imageSrc: '/img/5.jpg',
  },
  {
    id: 'gold-whisper',
    title: 'Gold Whisper',
    note: 'Premium highlight · rose-gold accents',
    imageSrc: '/img/6.jpg',
  },
] as const;

export const processSteps = [
  {
    id: 'inspiration',
    title: 'Inspiration',
    desc: 'A feeling, a story, a moment — captured before color touches canvas.',
  },
  {
    id: 'sketch',
    title: 'Sketch',
    desc: 'Quiet structure beneath the emotion, refined in minimal lines.',
  },
  {
    id: 'color-emotion',
    title: 'Color Emotion',
    desc: 'Blush and lavender tones meet charcoal depth — balance with intention.',
  },
  {
    id: 'final-canvas',
    title: 'Final Canvas',
    desc: 'Texture, highlights, and finishing details — made to live beautifully in your space.',
  },
] as const;

export const testimonials = [
  {
    name: 'Aarohi',
    role: 'Home décor lover',
    quote:
      'It feels like the painting is breathing with the room. Soft, premium, and deeply emotional.',
  },
  {
    name: 'Meera',
    role: 'Modern art collector',
    quote: 'Elegant without trying too hard. The palette is calm — and yet powerful.',
  },
  {
    name: 'Riya',
    role: 'Lifestyle buyer',
    quote: 'The details and texture are stunning. It adds a boutique-gallery feeling to my home.',
  },
] as const;
