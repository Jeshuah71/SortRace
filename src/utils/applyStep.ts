import type { SortStep } from '../types/sorting'

// Apply one animation step
export function applyStep(
  array: number[],
  step: SortStep
): number[] {

  // Preserve the original array
  const updated = [...array]

  // Get the positions involved
  const [i, j] = step.indices

  // Exchange two numbers
  if (step.action === 'swap') {

    const temp = updated[i]
    updated[i] = updated[j]
    updated[j] = temp
  }

  // Replace a number when needed
  if (step.action === 'overwrite' && step.values) {
    updated[i] = step.values[0]
  }

  // Return the updated array
  return updated
}
