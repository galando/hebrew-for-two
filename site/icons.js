// The small drawings on buttons and in the top bar. They take the colour of the text.

const line = (d, width = 2.2) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const full = (d) => `<path d="${d}" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`;
const disc = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;

const ICONS = {
  speaker: line('M4 9.500V14.500H7.500L12 18.500V5.500L7.500 9.500ZM15.500 9.500Q17.200 12 15.500 14.500M18.200 7Q21.500 12 18.200 17'),
  repeat: line('M19.500 12A7.500 7.500 0 1 1 16.800 6.200M17.500 2.500V6.800H13.200', 2.6),
  key: line('M11.500 12.500L20 4M17 7L19.700 9.700M14.300 9.700L16.500 11.900', 2.4) + '<circle cx="8" cy="16" r="4.600" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  thumb: line('M7.500 11L11 4Q13.800 4 13.500 7L13 10H18.500Q20.500 10.300 20.200 12.300L19.200 18Q18.800 20 17 20H7.500ZM7.500 11H4V20H7.500'),
  notYet: line('M5 5H19Q21 5 21 7V14Q21 16 19 16H12L7.500 20V16H5Q3 16 3 14V7Q3 5 5 5Z') + disc(8, 10.5, 1.3) + disc(12, 10.5, 1.3) + disc(16, 10.5, 1.3),
  // The page runs from right to left, so forward points to the left.
  next: line('M19.500 12H5M11 5.500L4.500 12L11 18.500', 2.8),
  back: line('M4.500 12H19M13 5.500L19.500 12L13 18.500', 2.8),
  swap: line('M5 8H18M14.500 4L18.500 8L14.500 12M19 16H6M9.500 12L5.500 16L9.500 20'),
  stations: full('M4 5H10V11H4ZM14 5H20V11H14ZM9 14H15V20H9Z'),

  // two equal shapes, two different shapes
  same: disc(6.4, 12, 5) + disc(17.6, 12, 5),
  different: disc(6.4, 12, 5) + full('M17.600 7.800L22 16.200H13.200Z'),

  // the signs of the rounds
  circle: disc(12, 12, 8.5),
  triangle: full('M12 4L21 19.500H3Z'),
  square: full('M4.500 4.500H19.500V19.500H4.500Z'),
  star: full('M12 2.800L14.800 9L21.500 9.700L16.500 14.200L17.900 20.900L12 17.500L6.100 20.900L7.500 14.200L2.500 9.700L9.200 9Z'),
  heart: full('M12 20.500C4 14.500 2.500 11 3 8.200C3.800 4 9.500 3 12 7.300C14.500 3 20.200 4 21 8.200C21.500 11 20 14.500 12 20.500Z'),

  ball: '<circle cx="12" cy="12" r="10.500" fill="#FFFFFF" stroke="#1B1F3B" stroke-width="1.8"/><path d="M12 7.800L16 10.700L14.500 15.400H9.500L8 10.700Z" fill="#1B1F3B"/><path d="M12 7.800V2M16 10.700L21.500 8.800M14.500 15.400L18 20.200M9.500 15.400L6 20.200M8 10.700L2.500 8.800" stroke="#1B1F3B" stroke-width="1.500" fill="none"/>'
};

export const SIGNS = ['circle', 'triangle', 'square', 'star', 'heart'];

export const iconSvg = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
