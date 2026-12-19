export function plan(seconds, budget, reserve) {
  if (![seconds,budget,reserve].every(Number.isSafeInteger) ||
      seconds<1 || budget<1 || budget>1e9 || seconds>1e9 ||
      reserve<0 || reserve>=budget) return null
  const rate=12.5
  const audio=Math.ceil(seconds*rate)
  const capacity=Math.floor((budget-reserve)/rate)
  return {audio,capacity,remaining:budget-reserve-audio,
          chunks:capacity?Math.ceil(seconds/capacity):null}
}