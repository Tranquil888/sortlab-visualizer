import type { SortStep, QuickSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Quick Sort: Divide and conquer algorithm that picks a pivot element,
 * partitions the array around the pivot, and recursively sorts the subarrays.
 */
export function quickSort(array: number[], config?: QuickSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { pivotStrategy: 'last', partitionScheme: 'lomuto' }
  const { pivotStrategy, partitionScheme } = cfg

  // Pivot selection strategies
  function selectPivot(low: number, high: number): number {
    switch (pivotStrategy) {
      case 'first':
        return low
      case 'last':
        return high
      case 'random':
        return low + Math.floor(Math.random() * (high - low + 1))
      case 'median3':
        const mid = Math.floor((low + high) / 2)
        const candidates = [
          { index: low, value: arr[low] },
          { index: mid, value: arr[mid] },
          { index: high, value: arr[high] }
        ]
        candidates.sort((a, b) => a.value - b.value)
        return candidates[1].index
      default:
        return high
    }
  }

  // Lomuto partition scheme
  function partitionLomuto(low: number, high: number): number {
    const pivotIndex = selectPivot(low, high)
    const pivot = arr[pivotIndex]
    
    // Move pivot to end if not already there
    if (pivotIndex !== high) {
      ;[arr[pivotIndex], arr[high]] = [arr[high], arr[pivotIndex]]
      steps.push({
        array: [...arr],
        action: 'swap',
        indices: [pivotIndex, high],
        description: `Moving pivot ${pivot} from position ${pivotIndex} to end (required for Lomuto partition)`,
        metadata: {
          subarrayStart: low,
          subarrayEnd: high,
          pivotIndex: high,
        },
      })
    }

    let i = low - 1

    steps.push({
      array: [...arr],
      action: 'partition',
      indices: [high],
      description: `Partitioning with pivot ${pivot} at position ${high}`,
      metadata: {
        subarrayStart: low,
        subarrayEnd: high,
        pivotIndex: high,
      },
    })

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [j, high],
        description: `Comparing ${arr[j]} with pivot ${pivot}`,
        metadata: {
          subarrayStart: low,
          subarrayEnd: high,
          pivotIndex: high,
        },
      })

      if (arr[j] <= pivot) {
        i++
        if (i !== j) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          steps.push({
            array: [...arr],
            action: 'swap',
            indices: [i, j],
            description: `Swapping ${arr[j]} and ${arr[i]}`,
            metadata: {
              subarrayStart: low,
              subarrayEnd: high,
              pivotIndex: high,
            },
          })
        }
      }
    }

    // Place pivot in correct position
    if (i + 1 !== high) {
      ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
      steps.push({
        array: [...arr],
        action: 'swap',
        indices: [i + 1, high],
        description: `Placing pivot ${pivot} at final position ${i + 1}`,
        metadata: {
          subarrayStart: low,
          subarrayEnd: high,
          pivotIndex: i + 1,
        },
      })
    }

    return i + 1
  }

  // Hoare partition scheme
  function partitionHoare(low: number, high: number): number {
    const pivotIndex = selectPivot(low, high)
    const pivot = arr[pivotIndex]
    
    steps.push({
      array: [...arr],
      action: 'partition',
      indices: [pivotIndex],
      description: `Partitioning with pivot ${pivot}`,
      metadata: {
        subarrayStart: low,
        subarrayEnd: high,
        pivotIndex: pivotIndex,
      },
    })

    let i = low - 1
    let j = high + 1

    while (true) {
      // Find element on left that should be on right
      do {
        i++
        // Safety check to prevent out-of-bounds access
        if (i > high) {
          return high - 1
        }
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [i, pivotIndex],
          description: `Comparing ${arr[i]} with pivot ${pivot}`,
          metadata: {
            subarrayStart: low,
            subarrayEnd: high,
            pivotIndex: pivotIndex,
          },
        })
      } while (arr[i] < pivot)

      // Find element on right that should be on left
      do {
        j--
        // Safety check to prevent out-of-bounds access
        if (j < low) {
          return low
        }
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [j, pivotIndex],
          description: `Comparing ${arr[j]} with pivot ${pivot}`,
          metadata: {
            subarrayStart: low,
            subarrayEnd: high,
            pivotIndex: pivotIndex,
          },
        })
      } while (arr[j] > pivot)

      if (i >= j) {
        return j
      }

      // Swap elements
      if (i !== j) {
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [i, j],
          description: `Swapping ${arr[j]} and ${arr[i]}`,
          metadata: {
            subarrayStart: low,
            subarrayEnd: high,
            pivotIndex: pivotIndex,
          },
        })
      }
    }
  }

  function sort(low: number, high: number) {
    if (low < high) {
      const pivotIndex = partitionScheme === 'lomuto' 
        ? partitionLomuto(low, high)
        : partitionHoare(low, high)

      if (partitionScheme === 'lomuto') {
        sort(low, pivotIndex - 1)
        sort(pivotIndex + 1, high)
      } else {
        // Hoare partition returns the partition point, need to handle differently
        sort(low, pivotIndex)
        sort(pivotIndex + 1, high)
      }
    }
  }

  sort(0, arr.length - 1)
  
  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

