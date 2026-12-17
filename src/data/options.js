export const optionGroups = {
  pcolor: {
    id: 'pcolor', label: 'Colour', required: true, kind: 'variant',
    choices: [
      { id: 'gold', label: 'Gold', swatch: '#C9A24A', price: 3500, image: 'pearl-cluster-gold.jpg' },
      { id: 'silver', label: 'Silver', swatch: '#C9CCD1', price: 3500, image: 'pearl-cluster-silver.jpg' },
    ],
  },
  hcolor: {
    id: 'hcolor', label: 'Colour', required: true, kind: 'variant',
    choices: [
      { id: 'gold', label: 'Gold', swatch: '#C9A24A', price: 3000, image: 'hand-chain-gold.jpg' },
      { id: 'silver', label: 'Silver', swatch: '#C9CCD1', price: 3000, image: 'hand-chain-silver.jpg' },
    ],
  },
  tstyle: {
    id: 'tstyle', label: 'Style', required: true, kind: 'variant',
    choices: [
      { id: 'red-apple', label: 'Red Apple Charm', swatch: '#C0262F', price: 4500, image: 'bracelet-red-apple.jpg' },
      { id: 'silver-round', label: 'Silver Round Charm', swatch: '#C9CCD1', price: 4500, image: 'bracelet-silver-circle.jpg' },
    ],
  },
  cstyle: {
    id: 'cstyle', label: 'Style', required: true, kind: 'variant',
    choices: [
      { id: 'wide', label: 'Wide Cuff', price: 4500, image: 'cuff-wide.jpg' },
      { id: 'open-weave', label: 'Open Weave Cuff', price: 4500, image: 'cuff-weave.jpg' },
    ],
  },
  wstyle: {
    id: 'wstyle', label: 'Style', required: true, kind: 'variant',
    choices: [
      { id: 'classic-gold', label: 'Classic Gold', price: 16000, image: 'wrist-stack-classic.jpg' },
      { id: 'iced-gold', label: 'Iced Gold', price: 16000, image: 'wrist-stack-iced.jpg' },
    ],
  },
  wcolor: {
    id: 'wcolor', label: 'Colour', required: true, kind: 'variant',
    choices: [
      { id: 'silver', label: 'Silver', swatch: '#C9CCD1', price: 8000 },
      { id: 'gold', label: 'Gold', swatch: '#D6B04A', price: 8000 },
    ],
  },
  bcolor: {
    id: 'bcolor', label: 'Dial Colour', required: true, kind: 'variant',
    choices: [
      { id: 'green', label: 'Green Dial', swatch: '#1F6F4A', price: 12000 },
      { id: 'silver', label: 'Silver', swatch: '#C9CCD1', price: 12000 },
      { id: 'gold', label: 'Gold', swatch: '#D6B04A', price: 12000 },
    ],
  },
}
