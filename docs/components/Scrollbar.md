# Scrollbar

The scrollbar on every scrolling area of the app: an 8px rounded track with a grey gradient along its length, and a tertiary thumb (at least 32px long). Neither has an outline. A 4px gap surrounds the scrollbar on every edge, so it takes a 16px gutter. It comes from Bloom's base styles, so there is nothing to import.

## When to use

Automatic on anything with `overflow-auto`. A single sideways row of chips (`ScrollRow`) hides it and uses arrows instead.

## Props

None. On a card (the foreground grey), add the `scrollbar-on-card` class to the card so the track takes the page background and still shows.

## Rules

The thumb is always tertiary. The track's gradient runs from grey-300 to the foreground grey on the page, and to the page background on a card. No outlines. Firefox can't draw gradients: it shows a thin tertiary scrollbar with square ends.
