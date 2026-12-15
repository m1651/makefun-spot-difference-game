// The three postcards and every difference hidden between their twins.
// Differences are listed easiest-first: Cozy mode uses the first seven.
import { drawHarbor } from './scene-harbor.js';
import { drawMarket } from './scene-market.js';
import { drawGarden } from './scene-garden.js';

export const SCENES = {
  harbor: {
    id: 'harbor',
    name: 'Pebblewick Harbor',
    blurb: 'A sunny fishing village, one very patient cat.',
    draw: drawHarbor,
    differences: [
      { id: 'sun', x: 78, y: 72, r: 46, label: 'The sun turned rosy' },
      { id: 'lighthouse', x: 492, y: 192, r: 46, label: 'The lighthouse changed its stripes' },
      { id: 'sign', x: 92, y: 262, r: 42, label: 'Fish & tea became fish & pea' },
      { id: 'sail', x: 320, y: 320, r: 44, label: 'The sail stripe changed colour' },
      { id: 'cat', x: 430, y: 392, r: 38, label: 'The harbour cat wandered off' },
      { id: 'roof', x: 146, y: 188, r: 42, label: 'A cottage roof changed colour' },
      { id: 'barrels', x: 56, y: 366, r: 38, label: 'An extra barrel appeared' },
      { id: 'cloud', x: 208, y: 56, r: 40, label: 'A little cloud drifted away' },
      { id: 'bunting', x: 362, y: 214, r: 32, label: 'One bunting flag turned white' },
      { id: 'gull', x: 356, y: 96, r: 32, label: 'An extra gull joined the flock' },
    ],
  },
  market: {
    id: 'market',
    name: 'Lantern Lane Market',
    blurb: 'Dusk, string lights, and something smells of cinnamon.',
    draw: drawMarket,
    differences: [
      { id: 'moon', x: 505, y: 62, r: 40, label: 'The crescent moon filled in' },
      { id: 'banner', x: 286, y: 55, r: 42, label: 'Lantern Lane became Lantern Lame' },
      { id: 'awning', x: 108, y: 196, r: 42, label: 'The left awning changed stripes' },
      { id: 'fruit', x: 256, y: 278, r: 42, label: 'Red apples became green pears' },
      { id: 'lantern', x: 508, y: 240, r: 38, label: 'The big lantern turned rose' },
      { id: 'price', x: 180, y: 366, r: 28, label: 'The price tag jumped from 3 to 8' },
      { id: 'cat', x: 44, y: 142, r: 34, label: 'The market cat left its windowsill' },
      { id: 'bulb', x: 152, y: 141, r: 28, label: 'One string-light bulb went missing' },
      { id: 'window', x: 212, y: 138, r: 28, label: 'The round window went dark' },
      { id: 'jars', x: 331, y: 262, r: 32, label: 'A jar of preserves vanished' },
    ],
  },
  garden: {
    id: 'garden',
    name: 'The Glasshouse Garden',
    blurb: 'Morning light, ripe apples, one ambitious fountain.',
    draw: drawGarden,
    differences: [
      { id: 'apples', x: 92, y: 206, r: 48, label: 'The apples ripened to gold' },
      { id: 'door', x: 291, y: 284, r: 42, label: 'The glasshouse door swung open' },
      { id: 'sunflower', x: 531, y: 220, r: 34, label: 'A sunflower shot up tall' },
      { id: 'can', x: 140, y: 398, r: 36, label: 'The watering can changed colour' },
      { id: 'birdhouse', x: 53, y: 272, r: 34, label: 'The birdhouse got a teal roof' },
      { id: 'flowers', x: 196, y: 356, r: 42, label: 'Pink blooms turned violet' },
      { id: 'butterfly', x: 462, y: 96, r: 32, label: 'A violet butterfly arrived' },
      { id: 'fountain', x: 286, y: 338, r: 46, label: 'The fountain sprays higher' },
      { id: 'beehive', x: 486, y: 384, r: 38, label: 'The beehive grew a stripe' },
      { id: 'stone', x: 428, y: 376, r: 32, label: 'A stepping stone went missing' },
    ],
  },
};

export const SCENE_ORDER = ['harbor', 'market', 'garden'];

export const DIFFICULTIES = {
  cozy: { id: 'cozy', name: 'Cozy', count: 7, seconds: 360, hitScale: 1.18, mistakeSeconds: 0, hints: 3 },
  classic: { id: 'classic', name: 'Classic', count: 10, seconds: 240, hitScale: 1.0, mistakeSeconds: 5, hints: 3 },
  expert: { id: 'expert', name: 'Expert', count: 10, seconds: 150, hitScale: 0.82, mistakeSeconds: 10, hints: 2 },
};
