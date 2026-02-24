import type { SearchStep } from './types'

export function interpolationSearch(array: number[], target: number): SearchStep[] {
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
    description: `Starting interpolation search for ${target} in the sorted array`,
    metadata: { 
      comparisons,
      searchRange: { start: low, end: high }
    }
  })

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    // Calculate probe position using interpolation formula
    let probeIndex: number
    
    if (arr[high] === arr[low]) {
      // All elements are the same in this range
      probeIndex = low
    } else {
      const ratio = (target - arr[low]) / (arr[high] - arr[low])
      probeIndex = low + Math.floor(ratio * (high - low))
    }

    // Ensure probe index is within bounds
    probeIndex = Math.max(low, Math.min(probeIndex, high))
    comparisons++

    // Add probe calculation step
    steps.push({
      array: [...arr],
      target,
      action: 'partition',
      indices: [probeIndex],
      description: `Interpolation: probing index ${probeIndex} in range [${low}, ${high}]`,
      metadata: { 
        comparisons,
        searchRange: { start: low, end: high },
        probeIndex
      }
    })

    // Compare probe element with target
    steps.push({
      array: [...arr],
      target,
      action: 'compare',
      indices: [probeIndex],
      description: `Comparing ${arr[probeIndex]} with target ${target}`,
      metadata: { 
        comparisons,
        searchRange: { start: low, end: high },
        probeIndex
      }
    })

    if (arr[probeIndex] === target) {
      steps.push({
        array: [...arr],
        target,
        action: 'found',
        indices: [probeIndex],
        description: `Found ${target} at index ${probeIndex}!`,
        metadata: { 
          comparisons,
          foundIndex: probeIndex,
          searchRange: { start: low, end: high }
        }
      })
      return steps
    } else if (arr[probeIndex] < target) {
      low = probeIndex + 1
      steps.push({
        array: [...arr],
        target,
        action: 'partition',
        indices: [probeIndex],
        description: `${arr[probeIndex]} < ${target}, searching right part [${low}, ${high}]`,
        metadata: { 
          comparisons,
          searchRange: { start: low, end: high },
          probeIndex
        }
      })
    } else {
      high = probeIndex - 1
      steps.push({
        array: [...arr],
        target,
        action: 'partition',
        indices: [probeIndex],
        description: `${arr[probeIndex]} > ${target}, searching left part [${low}, ${high}]`,
        metadata: { 
          comparisons,
          searchRange: { start: low, end: high },
          probeIndex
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
