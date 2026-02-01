import type { SortStep } from './types'

export function customSort(array: number[]): SortStep[] {
  // This is a placeholder implementation
  // The actual implementation will be provided by the user's code
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Default bubble sort implementation as fallback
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
