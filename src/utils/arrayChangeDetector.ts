import type { AlgorithmId, AlgorithmConfig } from '../algorithms/types'
import { algorithms } from '../algorithms'

export interface ChangeDetectionResult {
  willChange: boolean
  resultArray?: number[]
  changes?: Array<{from: number, to: number, index: number}>
  message?: string
}

/**
 * Detects if running an algorithm on an array will produce changes
 */
export function detectAlgorithmChanges(
  array: number[], 
  algorithm: AlgorithmId, 
  config?: AlgorithmConfig
): ChangeDetectionResult {
  // Handle empty array
  if (array.length === 0) {
    return {
      willChange: false,
      message: 'Array is empty'
    }
  }

  // Handle single element array
  if (array.length === 1) {
    return {
      willChange: false,
      message: 'Array has only one element'
    }
  }

  try {
    // Get the algorithm function
    const algorithmFunc = algorithms[algorithm].sortFunction
    
    // Run algorithm on a copy of the array
    const resultArray = [...array]
    const steps = algorithmFunc(resultArray, config)
    
    // Get the final state from the last step
    const finalState = steps.length > 0 ? steps[steps.length - 1].array : resultArray
    
    // Compare original array with final state
    const changes: Array<{from: number, to: number, index: number}> = []
    let hasChanges = false
    
    for (let i = 0; i < array.length; i++) {
      if (array[i] !== finalState[i]) {
        changes.push({
          from: array[i],
          to: finalState[i],
          index: i
        })
        hasChanges = true
      }
    }
    
    if (!hasChanges) {
      return {
        willChange: false,
        resultArray: finalState,
        message: 'Array is already sorted with current settings'
      }
    }
    
    return {
      willChange: true,
      resultArray: finalState,
      changes,
      message: `Algorithm will make ${changes.length} changes to the array`
    }
    
  } catch (error) {
    console.error('Error detecting algorithm changes:', error)
    return {
      willChange: true,
      message: 'Unable to detect changes - algorithm will run'
    }
  }
}

/**
 * Quick check if array is already sorted in ascending order
 */
export function isSortedAscending(array: number[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] > array[i + 1]) {
      return false
    }
  }
  return true
}

/**
 * Quick check if array is already sorted in descending order
 */
export function isSortedDescending(array: number[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] < array[i + 1]) {
      return false
    }
  }
  return true
}

/**
 * Get sorting direction from algorithm config
 */
export function getSortDirection(algorithm: AlgorithmId, config?: AlgorithmConfig): 'ascending' | 'descending' {
  // Handle algorithms that have direction settings
  if (algorithm === 'bubble' || algorithm === 'shaker') {
    const typedConfig = config as { direction?: 'ascending' | 'descending' }
    return typedConfig?.direction || 'ascending'
  }
  
  // Default to ascending for all other algorithms
  return 'ascending'
}
