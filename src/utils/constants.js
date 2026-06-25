export const SLICE_COLORS = [
  '#7c6ef5', '#22c55e', '#f97316', '#06b6d4',
  '#e879f9', '#facc15', '#f43f5e', '#34d399',
  '#818cf8', '#fb923c', '#2dd4bf', '#c084fc',
];

export const EMOJI_SUGGESTIONS = [
  '🍕', '🍣', '🍔', '🌮', '🍜', '🥗', '🍱', '🌯',
  '🍛', '🥩', '🍝', '🥘', '🌭', '🍗', '🫔', '🍲',
];

export const PRESET_GROUPS = [
  {
    name: 'Quick bites',
    icon: '⚡',
    restaurants: [
      { name: 'McDonald\'s', emoji: '🍔' },
      { name: 'Subway', emoji: '🥖' },
      { name: 'Pizza Hut', emoji: '🍕' },
      { name: 'Taco Bell', emoji: '🌮' },
    ],
  },
  {
    name: 'Date night',
    icon: '🕯️',
    restaurants: [
      { name: 'Italian Bistro', emoji: '🍝' },
      { name: 'Sushi Bar', emoji: '🍣' },
      { name: 'Steakhouse', emoji: '🥩' },
      { name: 'Thai Garden', emoji: '🍜' },
    ],
  },
  {
    name: 'Healthy picks',
    icon: '🥗',
    restaurants: [
      { name: 'Salad Bowl', emoji: '🥗' },
      { name: 'Poke House', emoji: '🍱' },
      { name: 'Juice Bar', emoji: '🥤' },
      { name: 'Grain Bowl', emoji: '🌾' },
    ],
  },
];

export function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export function getSliceColor(index) {
  return SLICE_COLORS[index % SLICE_COLORS.length];
}

export function truncate(str, max = 14) {
  return str.length > max ? str.slice(0, max - 1) + '…' : str;
}
