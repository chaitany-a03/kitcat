/**
 * ============================================================================
 * HOW TO EDIT OR ADD REASONS IN THIS LIST
 * ============================================================================
 * 
 * 1. Each reason in the `reasons` array below has:
 *    - `id`: Unique number identifier
 *    - `number`: The display reason number (e.g. 1, 2, 3... up to 100)
 *    - `title`: The title of the reason
 *    - `description`: The short romantic explanation or note
 *    - `icon` (optional): Emoji or icon accent
 * 
 * 2. To change a reason, simply edit the `title` or `description` strings.
 * 3. To add more reasons, duplicate an entry and update its `number`, `title`, & `description`.
 * 
 * The page will automatically handle navigation across all reasons in this array!
 * ============================================================================
 */

export interface Reason {
  id: number;
  number: number;
  title: string;
  description: string;
  icon?: string;
}

export const reasons: Reason[] = [
  {
    id: 1,
    number: 1,
    icon: '✨',
    title: 'Your Heartwarming Smile',
    description: 'The way your eyes crinkle when you laugh instantly brightens up my whole world and makes everything feel right.',
  },
  {
    id: 2,
    number: 2,
    icon: '🌹',
    title: 'Your Gentle Kindness',
    description: 'You care so deeply about everyone around you, and your gentle compassion inspires me to be a better person every single day.',
  },
  {
    id: 3,
    number: 3,
    icon: '🎶',
    title: 'The Way You Say My Name',
    description: 'No matter how chaotic or exhausting the day is, hearing your soft voice call my name instantly calms my soul.',
  },
  {
    id: 4,
    number: 4,
    icon: '🌙',
    title: 'Our Late Night Conversations',
    description: 'Losing track of time talking about everything from deep life dreams to silly random thoughts with you is my absolute favorite pastime.',
  },
  {
    id: 5,
    number: 5,
    icon: '💖',
    title: 'Your Uninhibited Laugh',
    description: 'That genuine, contagious laugh that comes straight from your heart and makes everyone in the room smile along with you.',
  },
  {
    id: 6,
    number: 6,
    icon: '🤗',
    title: 'How Safe I Feel With You',
    description: 'In your warm embrace, all the noise of the rest of the world fades away, and I am completely at peace.',
  },
  {
    id: 7,
    number: 7,
    icon: '⭐',
    title: 'Your Endless Belief In Me',
    description: 'You believe in me even when I doubt myself, giving me courage and strength to chase every dream.',
  },
  {
    id: 8,
    number: 8,
    icon: '🎀',
    title: 'Your Adorable Quirks',
    description: 'The cute little habits and expressions that make you uniquely you—and impossibly adorable in my eyes.',
  },
  {
    id: 9,
    number: 9,
    icon: '💌',
    title: 'Our Shared Inside Jokes',
    description: 'A single knowing look across a crowded room, and we both instantly break into smiles because we think as one.',
  },
  {
    id: 10,
    number: 10,
    icon: '❤️',
    title: 'You Are My Home',
    description: 'Wherever you are, that is where I belong. You are my today, my tomorrow, and my forever love.',
  },
];
