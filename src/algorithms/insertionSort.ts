import type { SortResult, SortStep } from '../types/sorting'

export function insertionSort(input: number[]): SortResult {

  // Copy the original array
  const array = [...input]

  // Store animation steps
  const steps: SortStep[] = []

  let comparisons = 0
  let swaps = 0

  // Start from the second number
  for (let i = 1; i < array.length; i++) {

    // Track the current position
    let j = i

    // Move backwards through the sorted section
    while (j > 0) {

      comparisons++

      steps.push({
        action: 'compare',
        indices: [j - 1, j]
      })

      // Stop when the number is in the correct position
      if (array[j - 1] <= array[j]) {
        break
      }

      // Swap neighboring numbers
      const temp = array[j]
      array[j] = array[j - 1]
      array[j - 1] = temp

      swaps++

      steps.push({
        action: 'swap',
        indices: [j - 1, j]
      })

      // Continue moving backwards
      j--
    }
  }

  steps.push({
    action: 'complete',
    indices: []
  })

  return {
    sortedArray: array,
    steps,
    comparisons,
    swaps
  }
}
