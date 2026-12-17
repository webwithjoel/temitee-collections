import { products } from '../src/data/products.js'
import { optionGroups } from '../src/data/options.js'
import { unitPrice, lineTotal, cartTotal } from '../src/utils/pricing.js'
import { formatNaira } from '../src/utils/format.js'

const find = (id) => products.find((product) => product.id === id)
const line = (id, quantity, selections = {}) => ({
  product: find(id),
  quantity,
  selections,
  note: '',
})

const examples = [
  {
    name: 'Colourful Statement Earrings x2',
    lines: [line('statement-earrings', 2)],
    expected: 8000,
  },
  {
    name: 'Pearl Cluster Earrings Silver x2',
    lines: [line('pearl-cluster', 2, { pcolor: 'silver' })],
    expected: 7000,
  },
  {
    name: 'Ring Hand Chain Gold + Crystal Heart Set',
    lines: [
      line('ring-hand-chain', 1, { hcolor: 'gold' }),
      line('heart-set', 1),
    ],
    expected: 8000,
  },
  {
    name: 'Wrist Stack Iced Gold + Women Silver',
    lines: [
      line('wrist-stack', 1, { wstyle: 'iced-gold' }),
      line('womens-watch', 1, { wcolor: 'silver' }),
    ],
    expected: 24000,
  },
  {
    name: 'Gold Knot Set + Pearl Bow Set x2',
    lines: [
      line('knot-set', 1),
      line('pearl-bow-set', 2),
    ],
    expected: 16000,
  },
]

let failed = false
for (const example of examples) {
  const actual = cartTotal(example.lines)
  const passed = actual === example.expected
  console.log(`${passed ? 'PASS' : 'FAIL'} ${example.name}: ${formatNaira(actual)} (expected ${formatNaira(example.expected)})`)
  if (!passed) failed = true
}

console.log(`unitPrice statement-earrings: ${formatNaira(unitPrice(find('statement-earrings')))}`)
console.log(`lineTotal statement-earrings x2: ${formatNaira(lineTotal(line('statement-earrings', 2)))}`)
console.log(`available pearl options: ${optionGroups.pcolor.choices.map((choice) => choice.label).join(', ')}`)

if (failed) process.exit(1)
