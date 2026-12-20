import type { SVGProps } from 'react';
import {
  AlmondTreeIcon,
  CornIcon,
  FlowersIcon,
  ForageGrassIcon,
  ForageLegumesIcon,
  GarlicIcon,
  LegumesIcon,
  MaltedBarleyIcon,
  OatsIcon,
  OilPlantIcon,
  PepperIcon,
  RapeseedIcon,
  RyeIcon,
  SugarbeetIcon,
  SugarIcon,
  WheatIcon,
} from './sprout';

// The one place that maps a crop name to its Sprout crop-types icon. Every
// crop shown with an icon goes through <CropIcon>, so the same crop always
// gets the same icon. Sprout groups crops the same way: all barley gets the
// malted-barley icon, oilseeds the rapeseed one, beans, peas and lentils
// the legumes one. Unknown crops get no icon rather than a made-up one.

export type CropIconKind =
  | 'wheat'
  | 'rye'
  | 'barley'
  | 'oats'
  | 'corn'
  | 'sugarbeet'
  | 'oilseed'
  | 'legumes'
  | 'forage_legumes'
  | 'forage_grass'
  | 'sugar'
  | 'flowers'
  | 'garlic'
  | 'oil_plant'
  | 'almond_tree'
  | 'pepper';

const RULES: [RegExp, CropIconKind][] = [
  // Before "legumes": clover and alfalfa are forage legumes.
  [/\b(clover|alfalfa|lucerne|forage legume)/, 'forage_legumes'],
  [/\b(grass|ley|pasture|silage|hay|timothy)\b/, 'forage_grass'],
  [/\b(wheat|triticale|spelt)\b/, 'wheat'],
  [/\brye\b/, 'rye'],
  [/\bbarley\b/, 'barley'],
  [/\boats?\b/, 'oats'],
  [/\b(corn|maize)\b/, 'corn'],
  [/\bsugar ?beet/, 'sugarbeet'],
  // After sugar beet: sugar cane and plain sugar.
  [/\bsugar/, 'sugar'],
  [/\b(flowers?|flower bulbs?)\b/, 'flowers'],
  [/\bgarlic\b/, 'garlic'],
  [/\b(oil plants?|olives?|oil palm)\b/, 'oil_plant'],
  [/\b(almonds?|almond trees?)\b/, 'almond_tree'],
  [/\b(peppers?|chil(e|i|li)s?|paprika)\b/, 'pepper'],
  [
    /\b(rape|rapeseed|turnip rape|oilseed|sunflower|safflower|camelina|linseed)\b/,
    'oilseed',
  ],
  [/\b(pea|peas|bean|beans|lentils?|vetch|chickpeas?|legumes?)\b/, 'legumes'],
];

/** The Sprout icon kind for a crop name, or undefined if Sprout has none. */
export function cropIconKind(crop: string): CropIconKind | undefined {
  const name = crop.toLowerCase();
  return RULES.find(([pattern]) => pattern.test(name))?.[1];
}

/** The crop's Sprout icon; renders nothing for a crop Sprout has no icon for. */
export function CropIcon({
  crop,
  ...props
}: { crop: string } & SVGProps<SVGSVGElement>) {
  switch (cropIconKind(crop)) {
    case 'wheat':
      return <WheatIcon {...props} />;
    case 'rye':
      return <RyeIcon {...props} />;
    case 'barley':
      return <MaltedBarleyIcon {...props} />;
    case 'oats':
      return <OatsIcon {...props} />;
    case 'corn':
      return <CornIcon {...props} />;
    case 'sugarbeet':
      return <SugarbeetIcon {...props} />;
    case 'oilseed':
      return <RapeseedIcon {...props} />;
    case 'legumes':
      return <LegumesIcon {...props} />;
    case 'forage_legumes':
      return <ForageLegumesIcon {...props} />;
    case 'forage_grass':
      return <ForageGrassIcon {...props} />;
    case 'sugar':
      return <SugarIcon {...props} />;
    case 'flowers':
      return <FlowersIcon {...props} />;
    case 'garlic':
      return <GarlicIcon {...props} />;
    case 'oil_plant':
      return <OilPlantIcon {...props} />;
    case 'almond_tree':
      return <AlmondTreeIcon {...props} />;
    case 'pepper':
      return <PepperIcon {...props} />;
    default:
      return null;
  }
}
