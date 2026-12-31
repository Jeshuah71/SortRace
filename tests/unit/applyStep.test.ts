import { describe, it, expect } from 'vitest'
import { applyStep } from '../../src/utils/applyStep'

describe('Apply Step', () => {

  it('swaps two numbers', () => {
    const result = applyStep([5, 2, 8], {
      action: 'swap',
      indices: [0, 1]
    })

    expect(result).toEqual([2, 5, 8])
  })

  it('preserves numbers during comparison', () => {
    const result = applyStep([5, 2, 8], {
      action: 'compare',
      indices: [0, 1]
    })

    expect(result).toEqual([5, 2, 8])
  })

  it('overwrites a number', () => {
    const result = applyStep([5, 2, 8], {
      action: 'overwrite',
      indices: [0],
      values: [10]
    })

    expect(results).toEqual([10, 2, 8])
  })
})
