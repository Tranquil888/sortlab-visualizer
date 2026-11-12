import type { SortStep } from './types'

export function customSort(array: number[]): SortStep[] {
  // Fallback until the user's own implementation is loaded.
  const steps: SortStep[] = []
  const arr = [...array]
  
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [j, j + 1],
        description: `Comparing ${arr[j]} and ${arr[j + 1]}`
      })
      
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [j, j + 1],
          description: `Swapping ${arr[j + 1]} and ${arr[j]}`
        })
      }
    }
  }
  
  return steps
}
