import type { SortStep, HeapSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Heap Sort: Builds a max heap from the array, then repeatedly extracts
 * the maximum element and places it at the end of the sorted portion.
 */
export function heapSort(array: number[], config?: HeapSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { type: 'max', heapifyMethod: 'floyd' }
  const { type, heapifyMethod } = cfg

  const compare = (a: number, b: number) => 
    type === 'max' ? a > b : a < b

  function heapify(n: number, i: number) {
    let target = i
    const left = 2 * i + 1
    const right = 2 * i + 2

    if (left < n) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [target, left],
        description: `Comparing ${arr[target]} and ${arr[left]}`,
        metadata: {
          heapSize: n,
        },
      })

      if (compare(arr[left], arr[target])) {
        target = left
      }
    }

    if (right < n) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [target, right],
        description: `Comparing ${arr[target]} and ${arr[right]}`,
        metadata: {
          heapSize: n,
        },
      })

      if (compare(arr[right], arr[target])) {
        target = right
      }
    }

    if (target !== i) {
      ;[arr[i], arr[target]] = [arr[target], arr[i]]
      steps.push({
        array: [...arr],
        action: 'heapify',
        indices: [i, target],
        description: `Heapifying: swapping ${arr[target]} and ${arr[i]}`,
        metadata: {
          heapSize: n,
        },
      })

      heapify(n, target)
    }
  }

  // Sift-up heapify method (top-down)
  function siftUpHeapify() {
    for (let i = 1; i < arr.length; i++) {
      let child = i
      let parent = Math.floor((child - 1) / 2)

      while (child > 0 && compare(arr[child], arr[parent])) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [child, parent],
          description: `Sift-up: comparing ${arr[child]} and ${arr[parent]}`,
          metadata: {
            heapSize: i + 1,
          },
        })

        ;[arr[child], arr[parent]] = [arr[parent], arr[child]]
        steps.push({
          array: [...arr],
          action: 'heapify',
          indices: [child, parent],
          description: `Sift-up: swapping ${arr[child]} and ${arr[parent]}`,
          metadata: {
            heapSize: i + 1,
          },
        })

        child = parent
        parent = Math.floor((child - 1) / 2)
      }
    }
  }

  // Build heap
  if (heapifyMethod === 'floyd') {
    // Floyd's bottom-up heapify (O(n))
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i)
    }
  } else {
    // Sift-up heapify (O(n log n))
    siftUpHeapify()
  }

  // Extract elements from heap one by one
  for (let i = arr.length - 1; i > 0; i--) {
    ;[arr[0], arr[i]] = [arr[i], arr[0]]
    steps.push({
      array: [...arr],
      action: 'swap',
      indices: [0, i],
      description: `Moving ${type === 'max' ? 'max' : 'min'} element ${arr[i]} to position ${i}`,
      metadata: {
        heapSize: i,
      },
    })

    heapify(i, 0)
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

