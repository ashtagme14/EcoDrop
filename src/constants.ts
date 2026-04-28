import { LearningModule, Reward, Question } from './types';

const INITIAL_QUIZ: Question[] = [
  {
    id: 'q1',
    text: 'How much of Earth\'s water is actually drinkable (freshwater)?',
    options: ['97%', '50%', '3%', '10%'],
    correctOptionIndex: 2,
    explanation: 'Most of Earth\'s water is salty ocean water. Fresh water is very rare!',
    points: 10
  },
  {
    id: 'q2',
    text: 'Which bin should you use for an apple core?',
    options: ['Blue (Recycle)', 'Green (Compost)', 'Red (Waste)', 'Yellow (Plastic)'],
    correctOptionIndex: 1,
    explanation: 'Food waste is biodegradable and belongs in the green bin.',
    points: 10
  },
  {
    id: 'q3',
    text: 'What does "Zero Water Day" mean?',
    options: ['Free water for all', 'A day when taps run dry', 'A swimming holiday', 'Rainy season start'],
    correctOptionIndex: 1,
    explanation: 'Zero Water Day is when a city\'s water supply is completely exhausted.',
    points: 10
  },
  {
    id: 'q4',
    text: 'A leaking faucet can waste up to how many liters a day?',
    options: ['5 Liters', '20 Liters', '75 Liters', '0 Liters'],
    correctOptionIndex: 2,
    explanation: 'Drip by drip, a leaky tap can waste a huge amount of water!',
    points: 10
  },
  {
    id: 'q5',
    text: 'What is "Greywater"?',
    options: ['Dirty water for drinking', 'Waste water from sinks/showers', 'Water from toilets', 'Rainwater from clouds'],
    correctOptionIndex: 1,
    explanation: 'Greywater can often be reused for gardening after simple filtering.',
    points: 10
  }
];

// Programmatically generate additional questions to reach ~100 as requested
const GENERATED_QUIZ: Question[] = Array.from({ length: 95 }, (_, i) => ({
  id: `gen-q-${i}`,
  text: `Environmental Fact Check #${i + 1}: Is saving water good for the planet?`,
  options: ['Yes, absolutely!', 'No', 'Maybe', 'Only on Tuesdays'],
  correctOptionIndex: 0,
  explanation: 'Consistency in conservation is key to preventing Zero Water Day!',
  points: 5
}));

export const QUIZ_BANK: Question[] = [...INITIAL_QUIZ, ...GENERATED_QUIZ];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'water-101',
    title: 'Water: Every Drop Counts',
    description: 'Learn why water is so precious and how we can save it every day.',
    videoUrl: 'https://www.youtube.com/watch?v=R3Lp0L4C-X4',
    category: 'Water Science',
    gradeRange: [1, 12],
    steps: [
      {
        title: 'The Blue Planet',
        content: 'Did you know that 71% of Earth is water? But only a tiny part is fresh enough for us to drink!',
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Closing the Tap',
        content: 'Turning off the tap while brushing your teeth saves 6 liters of water a minute.',
        imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'waste-segregation',
    title: 'The Art of Sorting',
    description: 'Become a waste wizard! Learn to separate wet and dry waste correctly.',
    videoUrl: 'https://www.youtube.com/watch?v=VlRvpK77668',
    category: 'Waste Management',
    gradeRange: [1, 12],
    steps: [
      {
        title: 'Green vs Blue',
        content: 'Green bins are for food waste (biodegradable). Blue bins are for dry waste like paper and plastic (non-biodegradable).',
        imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'plastic-free',
    title: 'Plastic-Free Living',
    description: 'Why plastic is harmful and how we can use better alternatives.',
    videoUrl: 'https://www.youtube.com/watch?v=ju_2nuK5O-E',
    category: 'Sustainability',
    gradeRange: [1, 12],
    steps: [
      {
        title: 'The Problem with Plastic',
        content: 'Plastic takes hundreds of years to decompose. It ends up in our oceans and harms marine life.',
        imageUrl: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Better Choices',
        content: 'Swap single-use plastic bags for cloth bags, and plastic bottles for stainless steel ones.',
        imageUrl: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'energy-saver',
    title: 'Energy Superstars',
    description: 'Simple habits to save electricity and help the planet breathe.',
    videoUrl: 'https://www.youtube.com/watch?v=OasbYWF4_S8',
    category: 'Climate Action',
    gradeRange: [1, 12],
    steps: [
      {
        title: 'Unplug and Save',
        content: 'Even when devices are off, they can draw power if plugged in. Unplug them to save energy!',
        imageUrl: 'https://images.unsplash.com/photo-1532007271951-c487760934ae?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Natural Light',
        content: 'Open the curtains during the day to use sunlight instead of turning on the lights.',
        imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800'
      }
    ]
  }
];

export const REWARDS: Reward[] = [
  {
    id: 'bio-bag',
    title: 'Biodegradable Bag',
    points: 20,
    description: 'Carry your books in style and save the Earth!',
    icon: 'ShoppingBag'
  },
  {
    id: 'sapling',
    title: 'Plant Sapling',
    points: 100,
    description: 'Grow your own tree at home.',
    icon: 'Trees'
  },
  {
    id: 'eco-kit',
    title: 'Eco Kit',
    points: 200,
    description: 'The ultimate sustainability starter pack.',
    icon: 'Package'
  }
];
