import type { SearchAlgorithmMetadata } from './types'
import { linearSearch } from './linearSearch'
import { binarySearch } from './binarySearch'
import { jumpSearch } from './jumpSearch'
import { interpolationSearch } from './interpolationSearch'

export const searchAlgorithms: Record<string, SearchAlgorithmMetadata> = {
  linear: {
    id: 'linear',
    name: 'Линейный Поиск',
    description: 'Последовательно проверяет каждый элемент списка до тех пор, пока не будет найдено совпадение или весь список не будет просмотрен.',
    pseudocode: `function linearSearch(arr, target):
  for i = 0 to arr.length - 1:
    if arr[i] == target:
      return i
  return -1`,
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(1)',
    searchFunction: linearSearch,
    hasConfigurableOptions: false,
    requiresSortedArray: false,
  },
  binary: {
    id: 'binary',
    name: 'Бинарный Поиск',
    description: 'Эффективно ищет в отсортированном массиве, многократно деля интервал поиска пополам.',
    pseudocode: `function binarySearch(arr, target):
  low = 0
  high = arr.length - 1
  
  while low <= high:
    mid = (low + high) / 2
    if arr[mid] == target:
      return mid
    else if arr[mid] < target:
      low = mid + 1
    else:
      high = mid - 1
  return -1`,
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(1)',
    searchFunction: binarySearch,
    hasConfigurableOptions: false,
    requiresSortedArray: true,
  },
  jump: {
    id: 'jump',
    name: 'Поиск Перескакиванием',
    description: 'Ищет путем перескакивания вперед с фиксированными шагами, а затем выполняет линейный поиск в определенном блоке.',
    pseudocode: `function jumpSearch(arr, target):
  n = arr.length
  step = sqrt(n)
  prev = 0
  
  while arr[min(step, n) - 1] < target:
    prev = step
    step += sqrt(n)
    if prev >= n:
      return -1
  
  while arr[prev] < target:
    prev++
    if prev == min(step, n):
      return -1
  
  if arr[prev] == target:
    return prev
  return -1`,
    timeComplexity: {
      best: 'O(1)',
      average: 'O(√n)',
      worst: 'O(√n)',
    },
    spaceComplexity: 'O(1)',
    searchFunction: jumpSearch,
    hasConfigurableOptions: true,
    requiresSortedArray: true,
  },
  interpolation: {
    id: 'interpolation',
    name: 'Интерполяционный Поиск',
    description: 'Улучшенный бинарный поиск, который оценивает позицию цели на основе ее значения относительно конечных точек.',
    pseudocode: `function interpolationSearch(arr, target):
  low = 0
  high = arr.length - 1
  
  while low <= high and target >= arr[low] and target <= arr[high]:
    if low == high:
      if arr[low] == target:
        return low
      return -1
    
    pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    
    if arr[pos] == target:
      return pos
    else if arr[pos] < target:
      low = pos + 1
    else:
      high = pos - 1
  
  return -1`,
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log log n)',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(1)',
    searchFunction: interpolationSearch,
    hasConfigurableOptions: false,
    requiresSortedArray: true,
  },
}

export function getSearchAlgorithm(id: string): SearchAlgorithmMetadata | undefined {
  return searchAlgorithms[id]
}

export function getAllSearchAlgorithmIds(): string[] {
  return Object.keys(searchAlgorithms)
}
