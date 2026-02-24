import type { SearchStep } from './types'

export function binarySearch(array: number[], target: number): SearchStep[] {
  // Edge case validation
  if (!array || array.length === 0) {
    return [{
      array: [],
      target,
      action: 'not-found',
      indices: [],
      description: 'Array is empty - cannot search',
      metadata: { comparisons: 0, foundIndex: -1 }
    }]
  }

  const steps: SearchStep[] = []
  const arr = [...array] // Create a copy to avoid mutation
  let comparisons = 0
  let low = 0
  let high = arr.length - 1

  // Initial step showing the array and target
  steps.push({
    array: [...arr],
    target,
    action: 'compare',
    indices: [],
    description: `Starting binary search for ${target} in the sorted array`,
    metadata: { 
      comparisons,
      searchRange: { start: low, end: high }
    }
  })

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    comparisons++

    // Add comparison step with search range
    steps.push({
      array: [...arr],
      target,
      action: 'partition',
      indices: [mid],
      description: `Searching in range [${low}, ${high}], middle index is ${mid}`,
      metadata: { 
        comparisons,
        searchRange: { start: low, end: high },
        midIndex: mid
      }
    })

    // Compare middle element with target
    steps.push({
      array: [...arr],
      target,
      action: 'compare',
      indices: [mid],
      description: `Comparing ${arr[mid]} with target ${target}`,
      metadata: { 
        comparisons,
        searchRange: { start: low, end: high },
        midIndex: mid
      }
    })

    if (arr[mid] === target) {
      steps.push({
        array: [...arr],
        target,
        action: 'found',
        indices: [mid],
        description: `Found ${target} at index ${mid}!`,
        metadata: { 
          comparisons,
          foundIndex: mid,
          searchRange: { start: low, end: high }
        }
      })
      return steps
    } else if (arr[mid] < target) {
      low = mid + 1
      steps.push({
        array: [...arr],
        target,
        action: 'partition',
        indices: [mid],
        description: `${arr[mid]} < ${target}, searching right half [${low}, ${high}]`,
        metadata: { 
          comparisons,
          searchRange: { start: low, end: high },
          midIndex: mid
        }
      })
    } else {
      high = mid - 1
      steps.push({
        array: [...arr],
        target,
        action: 'partition',
        indices: [mid],
        description: `${arr[mid]} > ${target}, searching left half [${low}, ${high}]`,
        metadata: { 
          comparisons,
          searchRange: { start: low, end: high },
          midIndex: mid
        }
      })
    }
  }

  // Target not found
  steps.push({
    array: [...arr],
    target,
    action: 'not-found',
    indices: [],
    description: `${target} was not found in the array after ${comparisons} comparisons`,
    metadata: { 
      comparisons,
      foundIndex: -1,
      searchRange: { start: low, end: high }
    }
  })

  return steps
}
