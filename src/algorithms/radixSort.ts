import type { SortStep, RadixSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Radix Sort: Non-comparison sorting algorithm that sorts numbers by processing
 * individual digits, from least significant to most significant.
 */
export function radixSort(array: number[], config?: RadixSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { base: 10, direction: 'LSD' }
  const { base, direction } = cfg

  if (arr.length === 0) return steps

  // Helper function to get digit at position for given base
  const getDigit = (num: number, place: number) => {
    return Math.floor(Math.abs(num) / Math.pow(base, place)) % base
  }

  // Counting sort for specific digit place
  function countingSortByDigit(place: number) {
    const count = new Array(base).fill(0)
    const output = new Array(arr.length)

    // Count occurrences of each digit
    for (let i = 0; i < arr.length; i++) {
      const digit = getDigit(arr[i], place)
      count[digit]++
      
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [i],
        description: `Processing digit ${digit} at place ${place} (base ${base})`,
      })
    }

    // Modify count to store positions
    for (let i = 1; i < base; i++) {
      count[i] += count[i - 1]
    }

    // Build output array
    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = getDigit(arr[i], place)
      output[count[digit] - 1] = arr[i]
      count[digit]--
      
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [i],
        description: `Placing ${arr[i]} with digit ${digit} at position ${count[digit]}`,
      })
    }

    // Copy output back to array
    for (let i = 0; i < arr.length; i++) {
      arr[i] = output[i]
    }
  }

  // Find maximum number to determine number of digits
  const max = Math.max(...arr)
  const maxDigits = Math.floor(Math.log(Math.abs(max)) / Math.log(base)) + 1

  if (direction === 'LSD') {
    // Least Significant Digit first (standard approach)
    for (let place = 0; place < maxDigits; place++) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [],
        description: `Starting LSD pass for digit place ${place}`,
      })
      
      countingSortByDigit(place)
    }
  } else {
    // Most Significant Digit first (recursive approach)
    function msdRadixSort(start: number, end: number, place: number) {
      if (start >= end || place < 0) return

      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [],
        description: `Starting MSD pass for digit place ${place} (indices ${start}-${end})`,
      })

      // Create buckets for current digit place
      const buckets: number[][] = Array.from({ length: base }, () => [])
      
      // Distribute elements into buckets
      for (let i = start; i <= end; i++) {
        const digit = getDigit(arr[i], place)
        buckets[digit].push(arr[i])
        
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [i],
          description: `Placing ${arr[i]} in bucket ${digit} for digit place ${place}`,
        })
      }

      // Collect elements back from buckets
      let index = start
      for (let bucket = 0; bucket < base; bucket++) {
        for (const value of buckets[bucket]) {
          arr[index] = value
          steps.push({
            array: [...arr],
            action: 'move',
            indices: [index],
            description: `Moving ${value} from bucket ${bucket} to position ${index}`,
          })
          index++
        }
      }

      // Recursively sort each bucket (except for the last digit place)
      if (place > 0) {
        let bucketStart = start
        for (let bucket = 0; bucket < base; bucket++) {
          const bucketSize = buckets[bucket].length
          if (bucketSize > 1) {
            msdRadixSort(bucketStart, bucketStart + bucketSize - 1, place - 1)
          }
          bucketStart += bucketSize
        }
      }
    }

    msdRadixSort(0, arr.length - 1, maxDigits - 1)
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

