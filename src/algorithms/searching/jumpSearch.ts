import type { SearchStep } from './types'

export function jumpSearch(array: number[], target: number): SearchStep[] {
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
  
  const n = arr.length
  const jumpSize = Math.floor(Math.sqrt(n))
  let prev = 0
  let current = jumpSize

  // Initial step showing the array and target
  steps.push({
    array: [...arr],
    target,
    action: 'compare',
    indices: [],
    description: `Starting jump search for ${target} with jump size ${jumpSize}`,
    metadata: { 
      comparisons,
      jumpSize
    }
  })

  // Jump phase - find the block where target might be
  let lastJumpIndex = -1
  while (prev < n) {
    const jumpIndex = Math.min(current - 1, n - 1)
    
    // Add comparison step for the jump
    comparisons++
    
    steps.push({
      array: [...arr],
      target,
      action: 'jump',
      indices: [jumpIndex],
      description: `Jumping to index ${jumpIndex}, value ${arr[jumpIndex]} < ${target}`,
      metadata: { 
        comparisons,
        jumpIndex,
        jumpSize,
        currentBlock: { start: prev, end: jumpIndex }
      }
    })

    // If we found element >= target or reached end, stop jumping
    if (arr[jumpIndex] >= target || jumpIndex >= n - 1) {
      lastJumpIndex = jumpIndex
      break
    }

    // Move to next jump
    prev = current
    current += jumpSize
  }

  // Linear search within the identified block
  // The block starts from the position after the last jump and ends at the jump index where we stopped
  const blockStart = prev
  const blockEnd = lastJumpIndex >= 0 ? lastJumpIndex : Math.min(current - 1, n - 1)
  
  steps.push({
    array: [...arr],
    target,
    action: 'partition',
    indices: [],
    description: `Target might be in block [${blockStart}, ${blockEnd}], performing linear search`,
    metadata: { 
      comparisons,
      currentBlock: { start: blockStart, end: blockEnd }
    }
  })

  for (let i = blockStart; i <= blockEnd; i++) {
    if (i >= n) break
    
    comparisons++
    
    steps.push({
      array: [...arr],
      target,
      action: 'compare',
      indices: [i],
      description: `Comparing ${arr[i]} with target ${target}`,
      metadata: { 
        comparisons,
        currentIndex: i,
        currentBlock: { start: blockStart, end: blockEnd }
      }
    })

    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        target,
        action: 'found',
        indices: [i],
        description: `Found ${target} at index ${i}!`,
        metadata: { 
          comparisons,
          foundIndex: i,
          currentBlock: { start: blockStart, end: blockEnd }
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
