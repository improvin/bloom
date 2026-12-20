# CropIcon

The one place a crop name maps to its Sprout crop icon.

## Props

- `crop`: the crop's name in any case, such as "Malting barley". Plus the props of an `<svg>`.

## Rules

- Every crop shown with an icon goes through `CropIcon`, so the same crop always gets the same icon.
- All barley gets the malted-barley icon, oilseeds the rapeseed one, and beans, peas and lentils the legumes one.
- Also mapped: sugar (sugar cane), flowers, garlic, oil plant (olives, oil palm), almond tree and pepper (chili, paprika). Sugar beet keeps its own icon.
- A crop Sprout has no icon for renders nothing, never a made-up icon.
