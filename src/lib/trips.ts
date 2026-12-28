import type { ImageMetadata } from 'astro';
import camp from '../assets/photos/bmc-camp.jpg';

export interface Trip {
  name: string;
  /** Place and month, shown under the name. */
  facts: string;
  text: string[];
  photo: ImageMetadata;
  alt: string;
  caption: string;
}

// Add a new trip here. Remove it once the trip is over; an empty list hides the section and its menu link.
export const trips: Trip[] = [
  {
    name: 'Annapurna Base Camp',
    facts: 'Nepal, February 2027. The base camp is at 4,130 m.',
    text: [
      'I’m planning this trek now, and you can join me. The exact dates, cost and group size aren’t fixed yet.',
      'February is still winter there, so expect snow, freezing nights and plans that change with the weather.'
    ],
    photo: camp,
    alt: 'Orange, red and green tents spread across a snowy valley, seen from above',
    caption: 'Camp at Mirathang on my mountaineering course, October 2026'
  }
];
