import type { SortStep, RadixSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Radix Sort: Non-comparison sorting algorithm that sorts numbers by processing
 * individual digits, from least significant to most significant.
 */
export function radixSort(array: number[], config?: RadixSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  const cfg = config || { base: 10, direction: 'LSD' }
  const { base, direction } = cfg

  if (arr.length === 0) return steps

  const getDigit = (num: number, place: number) => {
    const absNum = Math.abs(num)
    return Math.floor(absNum / Math.pow(base, place)) % base
  }

  function countingSortByDigit(place: number) {
    const count = new Array(base).fill(0)
    const output = new Array(arr.length)

    for (let i = 0; i < arr.length; i++) {
      const digit = getDigit(arr[i], place)
      count[digit]++
      
      // For digit processing, use the current index and next index (or wrap around)
      const compareIndex = i < arr.length - 1 ? i + 1 : 0
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [i, compareIndex],
        description: `Processing digit ${digit} at place ${place} (base ${base}) for ${arr[i]}`,
      })
    }

    for (let i = 1; i < base; i++) {
      count[i] += count[i - 1]
    }

    // Build output array (stable sort - process from right to left)
    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = getDigit(arr[i], place)
      const position = count[digit] - 1
      output[position] = arr[i]
      count[digit]--
      
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [i, position],
        description: `Placing ${arr[i]} with digit ${digit} at position ${position}`,
      })
    }

    for (let i = 0; i < arr.length; i++) {
      arr[i] = output[i]
    }

    steps.push({
      array: [...arr],
      action: 'move',
      indices: [0, arr.length - 1],
      description: `Completed LSD pass for digit place ${place} - array now sorted by digit ${place}`,
    })
  }

  const max = Math.max(...arr)
  let maxDigits = 0
  let temp = Math.abs(max)
  
  if (temp === 0) {
    maxDigits = 1
  } else {
    while (temp > 0) {
      temp = Math.floor(temp / base)
      maxDigits++
    }
  }

  steps.push({
    array: [...arr],
    action: 'move',
    indices: [0, arr.length - 1],
    description: `Max value: ${max}, Base: ${base}, Max digits to process: ${maxDigits}`,
  })

  if (direction === 'LSD') {
    for (let place = 0; place < maxDigits; place++) {
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [0, arr.length - 1],
        description: `Starting LSD pass for digit place ${place} (base ${base})`,
      })
      
      countingSortByDigit(place)
    }

    // Negatives sort by absolute value, so they must be reversed and moved first.
    const negatives = arr.filter(num => num < 0)
    const positives = arr.filter(num => num >= 0)
    
    if (negatives.length > 0 && positives.length > 0) {
      steps.push({
        array: [...arr],
        action: 'move',
        indices: [0, arr.length - 1],
        description: `Separating negative and positive numbers for final ordering`,
      })

      const sortedNegatives = negatives.reverse()
      const finalArray = [...sortedNegatives, ...positives]
      
      for (let i = 0; i < finalArray.length; i++) {
        arr[i] = finalArray[i]
      }

      steps.push({
        array: [...arr],
        action: 'move',
        indices: [0, arr.length - 1],
        description: `Final array sorted: negatives first, then positives`,
      })
    }
  } else {
    function msdRadixSort(start: number, end: number, place: number) {
      if (start >= end || place < 0) return

      steps.push({
        array: [...arr],
        action: 'move',
        indices: [start, end],
        description: `Starting MSD pass for digit place ${place} (indices ${start}-${end})`,
      })

      const buckets: number[][] = Array.from({ length: base }, () => [])
      
      for (let i = start; i <= end; i++) {
        const digit = getDigit(arr[i], place)
        buckets[digit].push(arr[i])
        
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [i, i < arr.length - 1 ? i + 1 : 0],
          description: `Placing ${arr[i]} in bucket ${digit} for digit place ${place}`,
        })
      }

      let index = start
      for (let bucket = 0; bucket < base; bucket++) {
        for (const value of buckets[bucket]) {
          arr[index] = value
          steps.push({
            array: [...arr],
            action: 'move',
            indices: [index, index < arr.length - 1 ? index + 1 : 0],
            description: `Moving ${value} from bucket ${bucket} to position ${index}`,
          })
          index++
        }
      }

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

    if (maxDigits > 0) {
      msdRadixSort(0, arr.length - 1, maxDigits - 1)
    }
  }

  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

