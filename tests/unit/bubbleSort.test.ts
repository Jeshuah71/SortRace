import { describe, it, expect } from 'vitest'
import { bubbleSort } from '../../src/algorithms/bubbleSort'

describe('Bubble Sort', () => {

  it('sorts numbers correctly', () => {
    const result = bubbleSort([5, 3, 1])

    expect(result.sortedArray).toEqual([1, 3, 5])
  })

  it('counts comparisons and swaps correctly', () => {
    const result = bubbleSort([5, 3, 1])

    expect(result.comparisons).toBe(3)
    expect(result.swaps).toBe(3)
  })

  it('stops early when already sorted', () => {
    const result = bubbleSort([1, 2, 3])

    expect(result.comparisons).toBe(2)
    expect(result.swaps).toBe(0)
  })

  it('preserves the original array', () => {
    const input = [3, 2, 1]

    bubbleSort(input)

    expect(input).toEqual([3, 2, 1])
  })
})
