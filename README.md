Pi Poet — README
Pi Poet is a small p5.js sketch that displays digits of π as text in the browser and gradually replaces random digits with words.

What it does
Creates a centered, monospace text container.

Builds a dictionary of words grouped by length:

1-letter words: I, a

2-letter words: to, we, go, etc.

…up to 9-letter words like algorithm, structure, recursion.

Writes out 2,000 characters from the pi string, each digit wrapped in its own <span>.

Every 12 frames, picks a random span.

If that span still contains a digit 1–9, it replaces the digit with a random word whose length matches that digit.

Example: 7 might become machine, network, or pattern.

Digit 0 never changes because there is no wordsByLength[0] list.

Effect
The page starts as a block of π digits and slowly mutates into a mix of digits and words. Each changed span stays as a word, so the poem evolves in one direction: digits → words.

Notes
Requires p5.js.

The pi string is repeated via modulo if more than its length is needed.

Styling is set in setup(): Courier New, 22px, max width 900px, centered with margin.

The replacement logic only works on spans that still contain a digit; once a span becomes a word, it will not change again.
