// Available sorting algorithms
export type Algorithm =
  | 'buble'
  | 'selection'
  | 'insertion'
  | 'quick'

// Possible actions during sorting
export type Action =
  | 'compare'
  | 'swap'
  | 'overwrite'
  | 'complete'


// A single step in the animation
export interface SortStep {
  action: Action
  indices: number[]
  values?: number[]

}

// Final results of an algorithm
export interface SortResult {
  sortedArray: number[]
  steps: SortStep[]
  comparisons: number
  swaps: number
}

