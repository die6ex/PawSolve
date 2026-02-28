/* ========================================================================
   PAWSOLVE — Central Data Store
   ======================================================================== */

export interface Product {
  id: string;
  name: string;
  handle: string;
  collection: 'snuffling-station' | 'cognitive-canine';
  hook: string;
  tagline: string;
  price: number;
  compareAtPrice: number;
  badge?: 'BEST SELLER' | 'NEW';
  benefits: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  description: string;
  scienceNote: string;
}

export interface Review {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  productName: string;
}

export interface NavLink {
  label: string;
  href: string;
}

/* --- Announcement Messages --- */
export const ANNOUNCEMENT_MESSAGES: string[] = [
  '🚚 FREE shipping on orders over $50 — Limited time!',
  '🐾 30% OFF all enrichment toys — Use code PAWSOLVE30',
  '⭐ Rated 4.9/5 by 2,847+ happy pet parents',
  '🎁 Buy 2, Get 1 FREE on select products',
];

/* --- Navigation --- */
export const NAV_LINKS: NavLink[] = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Snuffling Station', href: '/collections/snuffling-station' },
  { label: 'Cognitive Canine', href: '/collections/cognitive-canine' },
  { label: 'Our Story', href: '/pages/our-story' },
  { label: 'Reviews', href: '/pages/reviews' },
  { label: 'Contact', href: '/pages/contact' },
];

/* --- Products --- */
export const PRODUCTS: Product[] = [
  {
    id: 'sensory-sunburst',
    name: 'Sensory Sunburst',
    handle: 'pet-rainbow-enrichment-mat-dog-play-snuffle-mat-for-boredom-stress-relief-treat-puzzle-games-interactive-nosework-pet-toy-encourages-natural-foraging-skills',
    collection: 'snuffling-station',
    hook: 'Our #1 best-selling snuffle mat — loved by 1,200+ pups',
    tagline: 'The ultimate sensory adventure for curious noses',
    price: 27.99,
    compareAtPrice: 39.99,
    badge: 'BEST SELLER',
    benefits: [
      'Engages natural foraging instincts',
      'Reduces anxiety & destructive behavior',
      'Machine washable & durable',
      'Non-slip silicone base',
    ],
    images: ['/images/products/sensory-sunburst-1.png', '/images/products/sensory-sunburst-2.png'],
    rating: 4.9,
    reviewCount: 1247,
    description: 'The Sensory Sunburst is our flagship snuffle mat, designed to turn mealtime into an enriching adventure. Each colorful petal hides treats and kibble, encouraging your dog to use their powerful sense of smell. Made from non-toxic, machine-washable fleece with a non-slip silicone base.',
    scienceNote: 'Studies show that 15 minutes of sniffing is equivalent to an hour of walking for mental stimulation. Snuffle mats activate the seeking system in your dog\'s brain, releasing dopamine and reducing cortisol levels by up to 40%.',
  },
  {
    id: 'fulfilling-flower',
    name: 'Fulfilling Flower',
    handle: 'fulfilling-flower-snuffle-mat-dog-enrichment-toy-puzzle-treat-dispenser-foraging-nosework',
    collection: 'snuffling-station',
    hook: 'A blooming good time for treat-loving pups',
    tagline: 'Petal-powered enrichment for happy dogs',
    price: 24.99,
    compareAtPrice: 35.99,
    badge: undefined,
    benefits: [
      'Multi-layer petal design for varied difficulty',
      'Slows down fast eaters naturally',
      'Soft, pet-safe fleece material',
      'Foldable & travel-friendly',
    ],
    images: ['/images/products/fulfilling-flower-1.jpg', '/images/products/fulfilling-flower-2.jpg'],
    rating: 4.8,
    reviewCount: 892,
    description: 'The Fulfilling Flower features layered petals of varying sizes that create different difficulty levels. Perfect for dogs who eat too fast, this mat encourages slow, mindful foraging while providing wonderful mental stimulation.',
    scienceNote: 'Slow feeding through snuffle mats can reduce bloat risk by 50% and improve digestion by encouraging natural eating behavior patterns.',
  },
  {
    id: 'stratified-summit',
    name: 'Stratified Summit',
    handle: 'stratified-summit-snuffle-mat-dog-enrichment-puzzle-treat-hiding-nosework-foraging-toy',
    collection: 'snuffling-station',
    hook: 'Multi-level challenge for advanced snufflers',
    tagline: 'Peak enrichment for the adventurous dog',
    price: 29.99,
    compareAtPrice: 42.99,
    badge: undefined,
    benefits: [
      'Three-tier difficulty levels',
      'Extra-large size for bigger breeds',
      'Heavy-duty non-slip backing',
      'Reinforced stitching for durability',
    ],
    images: ['/images/products/stratified-summit-1.jpg', '/images/products/stratified-summit-2.jpg'],
    rating: 4.9,
    reviewCount: 634,
    description: 'The Stratified Summit takes snuffle mats to new heights with three distinct tiers of difficulty. The layered mountain design challenges your dog to work through progressively harder hiding spots, keeping them engaged for longer.',
    scienceNote: 'Progressive difficulty in enrichment activities builds problem-solving resilience and confidence in dogs, reducing anxiety-related behaviors by up to 35%.',
  },
  {
    id: 'petal-pineapple',
    name: 'Petal Pineapple',
    handle: 'petal-pineapple-snuffle-mat-dog-enrichment-tropical-puzzle-treat-toy-nosework-foraging',
    collection: 'snuffling-station',
    hook: 'Tropical fun meets brain-boosting enrichment',
    tagline: 'A tropical twist on snuffle time',
    price: 22.99,
    compareAtPrice: 32.99,
    badge: 'NEW',
    benefits: [
      'Adorable pineapple design',
      'Compact size great for small-medium dogs',
      'Lightweight & portable',
      'Easy to fill with any treats',
    ],
    images: ['/images/products/petal-pineapple-1.png', '/images/products/petal-pineapple-2.png'],
    rating: 4.7,
    reviewCount: 312,
    description: 'The Petal Pineapple brings tropical vibes to your dog\'s enrichment routine. Its unique pineapple shape features multiple leaf pockets perfect for hiding treats, making it a fun and photogenic addition to playtime.',
    scienceNote: 'Novel shapes and textures stimulate a dog\'s curiosity centers in the brain, making enrichment activities more engaging and effective over time.',
  },
  {
    id: 'calming-cube',
    name: 'Calming Cube',
    handle: 'calming-cube-dog-puzzle-toy-cognitive-enrichment-treat-dispenser-interactive-brain-training',
    collection: 'cognitive-canine',
    hook: 'Peaceful puzzle play for anxious pups',
    tagline: 'Turn anxiety into focus with guided problem-solving',
    price: 26.99,
    compareAtPrice: 38.99,
    badge: undefined,
    benefits: [
      'Designed specifically for anxious dogs',
      'Gentle difficulty progression',
      'Quiet, non-disruptive play',
      'BPA-free, food-safe materials',
    ],
    images: ['/images/products/calming-cube-1.png', '/images/products/calming-cube-2.png'],
    rating: 4.8,
    reviewCount: 567,
    description: 'The Calming Cube is designed specifically for dogs prone to anxiety or stress. Its gentle puzzle mechanisms provide just enough challenge to redirect nervous energy into focused problem-solving, all without the noise or frustration of harder puzzles.',
    scienceNote: 'Task-focused activities activate the prefrontal cortex in dogs, shifting neural activity away from the amygdala (fear/anxiety center) and promoting a calm, focused mental state.',
  },
  {
    id: 'relaxing-rainbow',
    name: 'Relaxing Rainbow',
    handle: 'relaxing-rainbow-dog-puzzle-enrichment-toy-cognitive-treat-game-brain-training-interactive',
    collection: 'cognitive-canine',
    hook: 'Colorful cognitive challenge for clever dogs',
    tagline: 'Every color unlocks a new mental challenge',
    price: 28.99,
    compareAtPrice: 41.99,
    badge: undefined,
    benefits: [
      'Seven distinct puzzle zones',
      'Color-coded difficulty system',
      'Stimulates visual and olfactory senses',
      'Durable, chew-resistant construction',
    ],
    images: ['/images/products/relaxing-rainbow-1.png', '/images/products/relaxing-rainbow-2.png'],
    rating: 4.9,
    reviewCount: 445,
    description: 'The Relaxing Rainbow combines visual appeal with cognitive challenge. Seven color-coded zones each present a unique puzzle mechanism, from simple flaps to rotating compartments, giving your dog a spectrum of mental exercises.',
    scienceNote: 'Multi-sensory stimulation through different puzzle types helps build new neural pathways, keeping aging dogs mentally sharp and young dogs developing healthy cognitive patterns.',
  },
  {
    id: 'smarty-snake',
    name: 'Smarty Snake',
    handle: 'smarty-snake-dog-puzzle-toy-interactive-enrichment-cognitive-treat-dispenser-brain-game',
    collection: 'cognitive-canine',
    hook: 'Slithering fun meets serious brain training',
    tagline: 'The ultimate winding puzzle for smart pups',
    price: 25.99,
    compareAtPrice: 36.99,
    badge: undefined,
    benefits: [
      'Flexible segmented design',
      'Multiple treat-hiding compartments',
      'Can be configured in different shapes',
      'Engaging for solo or interactive play',
    ],
    images: ['/images/products/smarty-snake-1.png', '/images/products/smarty-snake-2.png'],
    rating: 4.8,
    reviewCount: 389,
    description: 'The Smarty Snake features a flexible, segmented body with multiple treat compartments. Its unique design lets you configure it in different shapes and difficulty levels, ensuring your dog never gets bored with the same puzzle twice.',
    scienceNote: 'Configurable toys that change shape activate spatial reasoning in dogs — a higher-order cognitive function that strengthens working memory and adaptive problem-solving skills.',
  },
];

/* --- Reviews --- */
export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    name: 'James R.',
    initials: 'JR',
    rating: 5,
    text: "My golden retriever used to destroy everything when we left. Since getting the Sensory Sunburst, he's completely calm. It's been a game-changer for our family. Worth every penny!",
    productName: 'Sensory Sunburst',
  },
  {
    id: 'review-2',
    name: 'Sarah M.',
    initials: 'SM',
    rating: 5,
    text: "I was skeptical about enrichment toys, but the Calming Cube literally transformed my anxious rescue dog. She went from pacing for hours to happily solving puzzles. I'm ordering two more!",
    productName: 'Calming Cube',
  },
  {
    id: 'review-3',
    name: 'Linda K.',
    initials: 'LK',
    rating: 5,
    text: "Best purchase I've made for my dog in years. The quality is incredible — survived my lab's enthusiastic chewing. The Stratified Summit keeps him busy for a solid 30 minutes. Absolute lifesaver!",
    productName: 'Stratified Summit',
  },
];

/* --- Trust Bar Items --- */
export const TRUST_BAR_ITEMS: string[] = [
  '🐾 Vet-Approved Enrichment',
  '📦 FREE Shipping Over $50',
  '⭐ 4.9/5 Rating (2,847 Reviews)',
  '🔬 Science-Backed Design',
  '💚 30-Day Money-Back Guarantee',
  '🇺🇸 Based in the USA',
  '♻️ Eco-Friendly Materials',
  '🎁 Buy 2, Get 1 FREE',
];

/* --- Helpers --- */
export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCollection(collection: 'snuffling-station' | 'cognitive-canine'): Product[] {
  return PRODUCTS.filter((p) => p.collection === collection);
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function getSavingsPercent(price: number, compareAtPrice: number): number {
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export const COLLECTIONS = {
  'snuffling-station': {
    title: 'The Snuffling Station',
    description: 'Snuffle mats that transform mealtime into an enriching sensory adventure. Designed to engage your dog\'s 300 million scent receptors.',
    theme: 'green' as const,
    image: '/images/lifestyle/dog-playing.jpg',
    features: [
      { icon: '👃', title: 'Scent Activated', desc: 'Engages natural foraging instincts through scent work' },
      { icon: '🧠', title: 'Mental Stimulation', desc: '15 min of sniffing = 1 hour of walking mentally' },
      { icon: '😌', title: 'Stress Reduction', desc: 'Reduces cortisol levels by up to 40%' },
    ],
  },
  'cognitive-canine': {
    title: 'Cognitive Canine',
    description: 'Interactive puzzle toys that challenge your dog\'s problem-solving abilities and build cognitive resilience.',
    theme: 'amber' as const,
    image: '/images/lifestyle/dog-home.jpg',
    features: [
      { icon: '🧩', title: 'Problem Solving', desc: 'Progressive difficulty builds confidence' },
      { icon: '💡', title: 'Neural Development', desc: 'Builds new cognitive pathways and spatial reasoning' },
      { icon: '🎯', title: 'Focus Training', desc: 'Redirects anxious energy into productive play' },
    ],
  },
};

export const FAQ_ITEMS = [
  {
    question: 'How do I clean the snuffle mats?',
    answer: 'All our snuffle mats are machine washable! Simply shake out any remaining treats, place in a mesh laundry bag, and wash on a gentle cycle with cold water. Air dry for best results.',
  },
  {
    question: 'Are your toys safe for aggressive chewers?',
    answer: 'Our Cognitive Canine puzzle toys are made from durable, BPA-free materials designed to withstand enthusiastic play. However, no toy is indestructible — we recommend supervised play, especially at first.',
  },
  {
    question: 'What size dog are these suitable for?',
    answer: 'Our products work great for all breeds! Small dogs love the Petal Pineapple and Fulfilling Flower, while larger breeds enjoy the Stratified Summit and Sensory Sunburst. Each product page includes size recommendations.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'We ship within 1-2 business days. Standard shipping takes 3-5 business days within the US. Free shipping is available on all orders over $50.',
  },
  {
    question: 'Do you offer a money-back guarantee?',
    answer: 'Absolutely! We offer a 30-day, no-questions-asked money-back guarantee. If you or your pup aren\'t satisfied, we\'ll refund your purchase in full.',
  },
  {
    question: 'Can these help with separation anxiety?',
    answer: 'Yes! Enrichment toys are one of the most vet-recommended tools for managing separation anxiety. They redirect your dog\'s focus and provide calming mental stimulation. Many customers report significant improvement within the first week.',
  },
];
