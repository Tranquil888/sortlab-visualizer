import type { SearchStep } from './types'

export function linearSearch(array: number[], target: number): SearchStep[] {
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

  // Initial step showing the array and target
  steps.push({
    array: [...arr],
    target,
    action: 'compare',
    indices: [],
    description: `Starting linear search for ${target} in the array`,
    metadata: { comparisons }
  })

  // Search through the array sequentially
  for (let i = 0; i < arr.length; i++) {
    comparisons++
    
    // Add comparison step
    steps.push({
      array: [...arr],
      target,
      action: 'compare',
      indices: [i],
      description: `Comparing ${arr[i]} with target ${target}`,
      metadata: { 
        comparisons,
        currentIndex: i
      }
    })

    // Check if element is found
    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        target,
        action: 'found',
        indices: [i],
        description: `Found ${target} at index ${i}!`,
        metadata: { 
          comparisons,
          foundIndex: i
        }
      })
      return steps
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
      foundIndex: -1
    }
  })

  return steps
}
