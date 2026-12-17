import { optionGroups } from '../data/options.js'
import { formatNaira } from './format.js'
import { lineTotal, cartTotal } from './pricing.js'

export function buildWhatsAppMessage(lines, checkout = {}) {
  const items = lines.map((line, index) => {
    const optionText = (line.product.groups || [])
      .map((groupId) => {
        const choiceId = line.selections?.[groupId]
        const choice = optionGroups[groupId]?.choices.find((item) => item.id === choiceId)
        return choice ? `${optionGroups[groupId].label}: ${choice.label}` : null
      })
      .filter(Boolean)
      .join(', ')

    const heading = `${index + 1}. ${line.product.name}${optionText ? ` (${optionText})` : ''} x${line.quantity}`
    const note = line.note ? `\n   Note: ${line.note}` : ''
    return `${heading} = ${formatNaira(lineTotal(line))}${note}`
  }).join('\n')

  const delivery = checkout.fulfillment === 'pickup'
    ? 'Pickup in Ibadan'
    : `Deliver to: ${checkout.address || ''}, ${checkout.city || ''}`
  const orderNote = checkout.orderNote ? `\nOrder note: ${checkout.orderNote}` : ''

  return [
    "Hello Temitee Collections! I'd like to place an order:",
    '',
    items,
    '',
    `Total: ${formatNaira(cartTotal(lines))}`,
    '',
    delivery,
    `Name: ${checkout.name || ''}`,
    `Phone: ${checkout.phone || ''}${orderNote}`,
    '',
    'Please confirm availability. Thank you!',
  ].join('\n')
}

export function buildWhatsAppUrl(lines, checkout = {}) {
  return `https://wa.me/2348168592107?text=${encodeURIComponent(buildWhatsAppMessage(lines, checkout))}`
}
