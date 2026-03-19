/**
 * Format a number as a USD price string.
 * e.g. 12400 → "$12,400"
 */
export const formatPrice = (amount) =>
  `$${amount.toLocaleString('en-US', { minimumFractionDigits: 0 })}`

/**
 * Calculate the discount percentage between two prices.
 */
export const discountPercent = (original, current) =>
  Math.round((1 - current / original) * 100)

/**
 * Clamp a number between min and max.
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
