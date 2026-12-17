import { optionGroups } from '../data/options.js'

export function unitPrice(product, selections = {}) {
  if (!product) return 0

  for (const groupId of product.groups || []) {
    const choiceId = selections[groupId]
    if (!choiceId) continue
    const group = optionGroups[groupId]
    const choice = group?.choices.find((item) => item.id === choiceId)
    if (choice && Number.isFinite(choice.price)) return choice.price
  }

  return Number(product.price) || 0
}

export function lineTotal(line) {
  if (!line) return 0
  return unitPrice(line.product, line.selections) * Math.max(1, Math.min(99, Number(line.quantity) || 1))
}

export function cartTotal(lines = []) {
  return lines.reduce((total, line) => total + lineTotal(line), 0)
}

export function fromPrice(product) {
  if (!product) return 0
  const optionPrices = (product.groups || []).flatMap((groupId) =>
    (optionGroups[groupId]?.choices || []).map((choice) => choice.price),
  )
  return Math.min(product.price, ...optionPrices.filter((price) => Number.isFinite(price)))
}

export function missingRequired(product, selections = {}) {
  if (!product) return []
  return (product.groups || []).filter((groupId) => {
    const group = optionGroups[groupId]
    return group?.required && !selections[groupId]
  })
}
