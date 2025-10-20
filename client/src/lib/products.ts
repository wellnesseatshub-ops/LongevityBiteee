import mitolynImg from '@assets/Screenshot 2025-10-20 at 10.59.12_1760940371155.png';
import prostativeImg from '@assets/Screenshot 2025-10-20 at 11.01.05_1760940371156.png';
import prodentimImg from '@assets/Screenshot 2025-10-20 at 11.01.44_1760940371156.png';
import gluco6Img from '@assets/Screenshot 2025-10-20 at 11.02.09_1760940371157.png';
import brainSongImg from '@assets/Screenshot 2025-10-20 at 11.04.38_1760940371160.png';
import jointGenesisImg from '@assets/Screenshot 2025-10-20 at 11.02.32_1760940371157.png';
import thyrafemmeImg from '@assets/Screenshot 2025-10-20 at 11.03.09_1760940371158.png';
import quietumPlusImg from '@assets/Screenshot 2025-10-20 at 11.03.31_1760940371158.png';
import yuSleepImg from '@assets/Screenshot 2025-10-20 at 11.04.04_1760940371159.png';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  benefits: string[];
  image: string;
  slug: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Mitolyn',
    tagline: 'Ignite Your Metabolism & Energy',
    category: 'Weight Loss',
    description: 'A revolutionary dietary supplement designed to support healthy mitochondria levels, helping your body burn more calories and boost energy naturally. This proprietary blend of 6 exotic nutrients and plants works with your body to optimize metabolic function.',
    benefits: [
      'Supports healthy mitochondria function',
      'Helps boost metabolism naturally',
      'Increases energy levels throughout the day',
      'Proprietary blend of 6 exotic nutrients',
      'Works with your body\'s natural processes'
    ],
    image: mitolynImg,
    slug: 'mitolyn'
  },
  {
    id: '2',
    name: 'ProstaVive',
    tagline: 'Complete Prostate Health Support',
    category: "Men's Health",
    description: 'A powerful natural formula designed to boost prostate health quickly using blood-boosting nutrients. ProstaVive supports healthy blood flow, optimizes cellular activity, and helps men maintain peak vitality and performance at any age.',
    benefits: [
      'Supports healthy prostate function',
      'Promotes optimal blood flow',
      'Optimizes cellular activity',
      'Helps maintain vitality and performance',
      'Natural, powerful formula for men'
    ],
    image: prostativeImg,
    slug: 'prostavive'
  },
  {
    id: '3',
    name: 'ProDentim',
    tagline: 'Revolutionary Oral Health Support',
    category: 'Dental Health',
    description: 'A doctor-formulated probiotic candy that combines 3.5 billion beneficial bacteria to support optimal oral health. ProDentim repopulates your mouth with good bacteria, helping maintain healthy gums, teeth, and respiratory function naturally.',
    benefits: [
      'Contains 3.5 billion beneficial bacteria',
      'Doctor-formulated probiotic blend',
      'Supports healthy gums and teeth',
      'Promotes respiratory health',
      'Easy-to-use candy format'
    ],
    image: prodentimImg,
    slug: 'prodentim'
  },
  {
    id: '4',
    name: 'Gluco6',
    tagline: 'Blood Sugar Balance Made Simple',
    category: 'Blood Sugar Support',
    description: 'A breakthrough natural formula designed to support healthy blood sugar levels through a unique approach targeting GLUT-4 receptor function. Gluco6 helps stabilize glucose levels, prevent spikes, and maintain steady energy throughout the day.',
    benefits: [
      'Targets GLUT-4 receptor function',
      'Helps stabilize blood sugar levels',
      'Prevents glucose spikes',
      'Maintains steady energy',
      'Breakthrough natural formula'
    ],
    image: gluco6Img,
    slug: 'gluco6'
  },
  {
    id: '5',
    name: 'Brain Song',
    tagline: "Activate Your Brain's Full Potential",
    category: 'Brain Health',
    description: 'A revolutionary 12-minute digital soundwave that uses brain entrainment technology to activate Gamma brain waves. Developed by neuroscientists, this audio track helps support brain clearance, sharpen thinking, and improve memory naturally.',
    benefits: [
      'Uses brain entrainment technology',
      'Activates Gamma brain waves',
      'Developed by neuroscientists',
      'Supports brain clearance',
      'Sharpens thinking and memory'
    ],
    image: brainSongImg,
    slug: 'brain-song'
  },
  {
    id: '6',
    name: 'Joint Genesis',
    tagline: 'Restore Youthful Joint Comfort',
    category: 'Joint Health',
    description: 'A unique approach to joint health that addresses the root cause of age-related joint discomfort: the loss of hyaluronan. Joint Genesis uses Mobilee to increase hyaluronan levels by 10x, helping restore joint cushioning, flexibility, and comfort.',
    benefits: [
      'Increases hyaluronan levels by 10x',
      'Addresses root cause of joint discomfort',
      'Restores joint cushioning',
      'Improves flexibility and comfort',
      'Uses patented Mobilee formula'
    ],
    image: jointGenesisImg,
    slug: 'joint-genesis'
  },
  {
    id: '7',
    name: 'Thyrafemme Balance',
    tagline: 'Feminine Thyroid Harmony',
    category: "Women's Health",
    description: 'A gentle 14-in-1 blend designed to support thyroid balance and whole feminine wellness. Thyrafemme combines vitamins, minerals, and botanicals to promote steady energy, balanced mood, and support for hair, skin, and metabolism.',
    benefits: [
      'Gentle 14-in-1 blend',
      'Supports thyroid balance',
      'Promotes steady energy',
      'Helps balance mood naturally',
      'Supports hair, skin, and metabolism'
    ],
    image: thyrafemmeImg,
    slug: 'thyrafemme-balance'
  },
  {
    id: '8',
    name: 'Quietum Plus',
    tagline: 'Natural Hearing & Tinnitus Relief',
    category: 'Hearing Support',
    description: 'A natural hearing support supplement designed to improve ear health, reduce tinnitus symptoms, and restore the brain-ear connection. Quietum Plus nourishes auditory nerves with essential vitamins and minerals for clearer, sharper hearing.',
    benefits: [
      'Supports ear health naturally',
      'Helps reduce tinnitus symptoms',
      'Restores brain-ear connection',
      'Nourishes auditory nerves',
      'Promotes clearer, sharper hearing'
    ],
    image: quietumPlusImg,
    slug: 'quietum-plus'
  },
  {
    id: '9',
    name: 'Yu Sleep',
    tagline: 'Sleep Deeply, Wake Refreshed',
    category: 'Sleep Support',
    description: 'A delicious, all-natural nano-enhanced sleep formula designed to help you fall asleep faster, stay asleep all night, and wake up truly refreshed. Yu Sleep works with your body\'s natural rhythm using 9 scientifically-backed ingredients.',
    benefits: [
      'Helps you fall asleep faster',
      'Supports staying asleep all night',
      'Wake up feeling refreshed',
      'Nano-enhanced formula',
      '9 scientifically-backed ingredients'
    ],
    image: yuSleepImg,
    slug: 'yu-sleep'
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
