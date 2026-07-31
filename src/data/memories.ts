/**
 * ============================================================================
 * HOW TO REPLACE A MEMORY IN THIS SCRAPBOOK
 * ============================================================================
 * 
 * 1. Copy your photo into the memories images folder:
 *    src/assets/images/memories/ (e.g. my-photo-1.jpg)
 * 
 * 2. Add or update the image import at the top of this file:
 *    import memory1Img from '../assets/images/memories/my-photo-1.jpg';
 * 
 * 3. Update the memory item in the `memories` array below:
 *    - `image`: The imported image variable (e.g. memory1Img)
 *    - `quote`: The single short romantic quote beneath the photo
 *    - `caption`: The romantic story or note behind the photo
 * 
 * Nothing else needs to be changed! The scrapbook page will automatically update.
 * ============================================================================
 */

import memory1Img from '../assets/images/memories/kt1.jpeg';
import memory2Img from '../assets/images/memories/Kt2.jpeg';
import memory3Img from '../assets/images/memories/kt3.jpeg';
import memory4Img from '../assets/images/memories/kt4.jpeg';
import memory5Img from '../assets/images/memories/kt5.jpeg';
import memory6Img from '../assets/images/memories/kt6.jpeg';
import memory7Img from '../assets/images/memories/kt7.jpeg';
import memory8Img from '../assets/images/memories/kt8.jpeg';

export interface Memory {
  id: number;
  image: string;
  quote: string;
  caption: string;
  rotation?: number;
  sticker?: 'tape' | 'heart' | 'rose' | 'sparkle' | 'star';
}

export const memories: Memory[] = [
  {
    id: 1,
    image: memory1Img,
    quote: "Where our forever began. ❤️",
    caption: "Remember how nervous we both were? You smiled over your latte, and all my nervousness melted away into magic.",
    rotation: -4,
    sticker: 'tape',
  },
  {
    id: 2,
    image: memory2Img,
    quote: "Every smile with you is my favorite.",
    caption: "Walking hand in hand by the ocean waves under a midnight sky, watching the stars reflect in your eyes.",
    rotation: 3,
    sticker: 'heart',
  },
  {
    id: 3,
    image: memory3Img,
    quote: "My favorite place is beside you.",
    caption: "Wrapped in warm blankets, sipping hot cocoa, and listening to the rain tap gently against the windowpane.",
    rotation: -3,
    sticker: 'sparkle',
  },
  {
    id: 4,
    image: memory4Img,
    quote: "You make every moment beautiful.",
    caption: "The golden sun dipped below the hills, painting the sky in pink and gold, but you were the only view I cared about.",
    rotation: 5,
    sticker: 'rose',
  },
  {
    id: 5,
    image: memory5Img,
    quote: "Another chapter of our love story.",
    caption: "Singing our favorite songs at the top of our lungs with the windows down and endless road ahead of us.",
    rotation: -5,
    sticker: 'star',
  },
  {
    id: 6,
    image: memory6Img,
    quote: "Happiness looks like us.",
    caption: "Pink petals falling around us like soft confetti as we shared secrets under the blooming trees.",
    rotation: 2,
    sticker: 'rose',
  },
  {
    id: 7,
    image: memory7Img,
    quote: "Every picture reminds me how lucky I am.",
    caption: "Soft candlelight, quiet music in the background, and laughter that filled our hearts until the late hours.",
    rotation: -4,
    sticker: 'heart',
  },
  {
    id: 8,
    image: memory8Img,
    quote: "Today, tomorrow, and always. ❤️",
    caption: "No matter where our journey leads, my hand will always find its home inside yours. Happy Girlfriend's Day, KitCat!",
    rotation: 4,
    sticker: 'sparkle',
  },
];
