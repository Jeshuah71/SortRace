import type { SortResult, SortStep } from '../types/sorting'

export function bubbleSort(input: number[]): SortResult {

  // Copy the original array
  const array = [...input]

  // Store animation steps
  const steps: SortStep[] = []

  // Track performance
  let comparisons = 0
  let swaps = 0

  // Repeat passes through the array
  for (let i = 0; i < array.length - 1; i++) {

    // Track whether anything changed
    let swapped = false

    // Compare neighboring numbers
    for (let j = 0; j < array.length - i - 1; j++) {

      comparisons ++

      steps.push({
        action: 'compare',
        indices: [j, j + 1]
      })

      // Swap if they are in the wrong order
      if (array[j] > array[j + 1]) {

        const temp = array[j]
        array[j] = array[j + 1]
        array[j + 1] = temp

        swaps++
        swapped = true

        steps.push({
          action: 'swap',
          indices: [j, j + 1]
        })
      }
    }

    // Stop early if already sorted
    if (!swapped) break
  }

  // Mark sorting as complete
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
