import type { SortResult, SortStep } from '../types/sorting'

export function quickSort(input: number[]): SortResult {

  // Copy the original array
  const array = [...input]

  // Store animation steps
  const steps: SortStep[] = []

  let comparisons = 0
  let swaps = 0

  // Exchange two numbers
  function swap(i: number, j: number) {

    // Avoid swapping the same position
    if (i === j) return

    const temp = array[i]
    array[i] = array[j]
    array[j] = temp

    swaps++

    steps.push({
      action: 'swap',
      indices: [i, j]
    })
  }

  // Divide the array around a pivot
  function partition(low: number, high: number): number {

    // Choose the last number as the pivot
    const pivot = array[high]

    let i = low

    // Compare each number against the pivot
    for (let j = low; j < high; j++) {

      comparisons++

      steps.push({
        action: 'compare',
        indices: [j, high]
      })

      // Move smaller numbers to the left
      if (array[j] < pivot) {
        swap(i, j)
        i++
      }
    }

    // Place the pivot in its correct position
    swap(i, high)

    return i
  }

  // Recursively sort both sides
  function sort(low: number, high: number) {

    // Stop when there is one or zero elements
    if (low >= high) return

    // Find the pivot's final position
    const pivotIndex = partition(low, high)

    // Sort the left side
    sort(low, pivotIndex - 1)

    // Sort the right side
    sort(pivotIndex + 1, high)
  }

  // Start sorting the entire array
  sort(0, array.length - 1)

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
