import type { ImageMetadata } from 'astro';
import pointing from '../assets/photos/portrait-pointing.jpg';

export interface Trip {
  name: string;
  /** Place and month, shown under the name. */
  facts: string;
  text: string[];
  photo: ImageMetadata;
  alt: string;
  caption?: string;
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
    photo: pointing,
    alt: 'Rupesh in sunglasses and a striped jumper, smiling and pointing at the camera, with snowy hills behind'
  }
];
