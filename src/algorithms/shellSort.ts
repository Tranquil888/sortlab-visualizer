import type { SortStep, ShellSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Shell Sort: Generalization of insertion sort that allows exchange of items
 * that are far apart. Uses a gap sequence to sort elements at various intervals.
 */
export function shellSort(array: number[], config?: ShellSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { gapSequence: 'shell' }
  const { gapSequence } = cfg

  // Gap sequence generators
  function* shellGaps(n: number): Generator<number> {
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      yield gap
    }
  }

  function* knuthGaps(n: number): Generator<number> {
    let gap = 1
    while (gap < n / 3) {
      gap = gap * 3 + 1
    }
    while (gap > 0) {
      yield gap
      gap = Math.floor(gap / 3)
    }
  }

  function* ciuraGaps(n: number): Generator<number> {
    // Ciura's gap sequence (empirically optimal for many cases)
    const ciuraSequence = [701, 301, 132, 57, 23, 10, 4, 1]
    for (const gap of ciuraSequence) {
      if (gap < n) {
        yield gap
      }
    }
  }

  // Select gap sequence based on configuration
  let gaps: number[]
  if (gapSequence === 'knuth') {
    gaps = Array.from(knuthGaps(arr.length))
  } else if (gapSequence === 'ciura') {
    gaps = Array.from(ciuraGaps(arr.length))
  } else {
    gaps = Array.from(shellGaps(arr.length))
  }

  // Shell sort with the selected gap sequence
  for (const gap of gaps) {
    steps.push({
      array: [...arr],
      action: 'compare',
      indices: [],
      description: `Starting pass with gap ${gap} (${gapSequence} sequence)`,
    })

    // Do a gapped insertion sort for this gap size
    for (let i = gap; i < arr.length; i++) {
      const temp = arr[i]
      let j = i

      // Compare elements at gap distance
      while (j >= gap && arr[j - gap] > temp) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [j - gap, j],
          description: `Comparing ${arr[j - gap]} and ${arr[j]} (gap ${gap})`,
        })

        arr[j] = arr[j - gap]
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [j - gap, j],
          description: `Moving ${arr[j]} to position ${j}`,
        })
        j -= gap
      }

      if (j !== i) {
        arr[j] = temp
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [i, j],
          description: `Inserting ${temp} at position ${j}`,
        })
      }
    }
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

