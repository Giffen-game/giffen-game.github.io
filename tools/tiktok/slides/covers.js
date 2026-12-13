// One cover per slideshow format, with this week's real content, for sign-off before the full slideshows are made.
const C = LOOK.COVER;
window.SCENE = { slides: [
  () => C.answers({ day: 'MON 14 DEC', event: 'QUANTITATIVE EASING', rule: '+10 points on every accepted answer', teaser: 'Seven prompts. The safe answer vs the 100-point one.' }),
  () => C.tier({ q: 'Name an example of a private good.', answers: ['Laptop', 'Food', 'A private locker', 'Hotel room', 'Phone'] }),
  () => C.climb({ q: 'Name something a household might sacrifice by buying a new car.', first: 'Savings' }),
  () => C.quote({ q: 'In truth, the gold standard is already a barbarous relic.', names: ['ADAM SMITH', 'J. M. KEYNES', 'M. FRIEDMAN'] }),
  () => C.week({ days: [['MON 21', 'WINDFALL TAX', 'every answer capped at 70'], ['TUE 22', 'RECESSION', 'Free goods 0, Giffen goods 150'], ['WED 23', 'BULL RUN', 'last prompt pays double'], ['THU 24', 'FLASH TRADING', '20 seconds a prompt'], ['FRI 25', 'PRICE FLOOR', 'every score at least 25'], ['SAT 26', 'WINDFALL TAX', 'every answer capped at 70'], ['SUN 27', 'OPENING BELL', 'first prompt pays double']] }),
] };
