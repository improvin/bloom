# Scrollbar

Sprout's scrollbar, on every scrolling area of the app: an 8px rounded track with a brand-primary thumb (at least 32px long). It comes from Bloom's base styles, so there is nothing to import.

## When to use

Automatic on anything with `overflow-auto`. A single sideways row of chips (`ScrollRow`) hides it and uses arrows instead.

## Props

None. On a card (the foreground grey), add the `scrollbar-on-card` class to the card so the track takes the page background and still shows.

## Rules

The thumb is always brand-primary. The track is the foreground grey on the page and the page background on a card. Firefox shows a thin brand scrollbar with square ends.
