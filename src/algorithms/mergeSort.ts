import type { SortStep, MergeSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Merge Sort: Divide and conquer algorithm that splits the array in half,
 * recursively sorts both halves, then merges them back together.
 */
export function mergeSort(array: number[], config?: MergeSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { execution: 'recursive', threshold: 10 }
  const { execution, threshold } = cfg

  // Insertion sort for small subarrays
  function insertionSortSubarray(start: number, end: number) {
    for (let i = start + 1; i <= end; i++) {
      const key = arr[i]
      let j = i - 1

      while (j >= start && arr[j] > key) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [j, i],
          description: `Insertion sort: comparing ${arr[j]} and ${key}`,
        })

        arr[j + 1] = arr[j]
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [j, j + 1],
          description: `Insertion sort: moving ${arr[j + 1]} to position ${j + 1}`,
        })
        j--
      }

      if (j + 1 !== i) {
        arr[j + 1] = key
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [i, j + 1],
          description: `Insertion sort: inserting ${key} at position ${j + 1}`,
        })
      }
    }
  }

  function merge(left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1)
    const rightArr = arr.slice(mid + 1, right + 1)

    let i = 0,
      j = 0,
      k = left

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [left + i, mid + 1 + j],
        description: `Comparing ${leftArr[i]} and ${rightArr[j]} in merge`,
        metadata: {
          subarrayStart: left,
          subarrayEnd: right,
        },
      })

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i]
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [left + i, k],
          description: `Merging ${leftArr[i]} to position ${k}`,
          metadata: {
            subarrayStart: left,
            subarrayEnd: right,
          },
        })
        i++
      } else {
        arr[k] = rightArr[j]
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [mid + 1 + j, k],
          description: `Merging ${rightArr[j]} to position ${k}`,
          metadata: {
            subarrayStart: left,
            subarrayEnd: right,
          },
        })
        j++
      }
      k++
    }

    // Copy remaining elements
    while (i < leftArr.length) {
      arr[k] = leftArr[i]
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [left + i, k],
        description: `Merging remaining ${leftArr[i]} to position ${k}`,
        metadata: {
          subarrayStart: left,
          subarrayEnd: right,
        },
      })
      i++
      k++
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j]
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [mid + 1 + j, k],
        description: `Merging remaining ${rightArr[j]} to position ${k}`,
        metadata: {
          subarrayStart: left,
          subarrayEnd: right,
        },
      })
      j++
      k++
    }
  }

  if (execution === 'recursive') {
    // Recursive implementation
    function sort(left: number, right: number) {
      if (left < right) {
        // Use insertion sort for small subarrays
        if (right - left + 1 <= threshold) {
          insertionSortSubarray(left, right)
          return
        }

        const mid = Math.floor((left + right) / 2)

        steps.push({
          array: [...arr],
          action: 'partition',
          indices: [left, mid, right],
          description: `Partitioning from ${left} to ${right}`,
          metadata: {
            subarrayStart: left,
            subarrayEnd: right,
          },
        })

        sort(left, mid)
        sort(mid + 1, right)
        merge(left, mid, right)
      }
    }

    sort(0, arr.length - 1)
  } else {
    // Iterative (bottom-up) implementation
    const n = arr.length
    
    for (let width = 1; width < n; width *= 2) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [],
        description: `Starting iterative merge pass with width ${width}`,
      })

      for (let i = 0; i < n; i += 2 * width) {
        const left = i
        const mid = Math.min(i + width - 1, n - 1)
        const right = Math.min(i + 2 * width - 1, n - 1)

        if (mid < right) {
          // Use insertion sort for small subarrays
          if (right - left + 1 <= threshold) {
            insertionSortSubarray(left, right)
          } else {
            merge(left, mid, right)
          }
        }
      }
    }
  }
  
  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

