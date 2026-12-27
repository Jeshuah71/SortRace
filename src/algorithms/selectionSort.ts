import type { SortResult, SortStep } from '../types/sorting'

export function selectionSort(input: number[]): SortResult {

  // Copy the original array
  const array = [...input]

  // Store animation steps
  const steps: SortStep[] = []

  let comparisons = 0
  let swaps = 0

  // Select the position to fill
  for (let i = 0; i < array.length - 1; i++) {

    // Assume the current number is the samllest
    let minIndex = i

    // Search for a smaller number
    for (let j = i + 1; j < array.length; j++) {

      comparisons++

      steps.push({
        action: 'compare',
        indices: [minIndex , j]
      })

      // Remember the smallest number's position
      if (array[j] < array[minIndex]) {
        minIndex = j
      }
    }

    // Swap only when necessary
    if (minIndex !== i) {

      const temp = array[i]
      array[i] = array[minIndex]
      array[minIndex] = temp

      swaps++

      steps.push({
        action: 'swap',
        indices: [i, minIndex]
      })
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
