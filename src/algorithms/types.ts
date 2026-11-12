export type SortActionType = 'compare' | 'swap' | 'merge' | 'partition' | 'heapify' | 'move'

export interface BaseAlgorithmConfig {
}

export interface BubbleSortConfig extends BaseAlgorithmConfig {
  direction: 'ascending' | 'descending'
  earlyExit: boolean
}

export interface ShakerSortConfig extends BaseAlgorithmConfig {
  direction: 'ascending' | 'descending'
  earlyExit: boolean
}

export interface SelectionSortConfig extends BaseAlgorithmConfig {
  mode: 'min' | 'max' | 'double'
}

export interface InsertionSortConfig extends BaseAlgorithmConfig {
  search: 'linear' | 'binary'
  writeStrategy: 'swap' | 'shift'
}

export interface MergeSortConfig extends BaseAlgorithmConfig {
  execution: 'recursive' | 'iterative'
  threshold: number // 0-50, switch to insertion sort for small subarrays
}

export interface QuickSortConfig extends BaseAlgorithmConfig {
  pivotStrategy: 'first' | 'last' | 'random' | 'median3'
  partitionScheme: 'lomuto' | 'hoare'
}

export interface HeapSortConfig extends BaseAlgorithmConfig {
  type: 'max' | 'min'
  heapifyMethod: 'floyd' | 'siftUp'
}

export interface ShellSortConfig extends BaseAlgorithmConfig {
  gapSequence: 'shell' | 'knuth' | 'ciura'
}

export interface RadixSortConfig extends BaseAlgorithmConfig {
  base: 2 | 4 | 10
  direction: 'LSD' | 'MSD'
}

export type AlgorithmConfig = 
  | BubbleSortConfig
  | ShakerSortConfig
  | SelectionSortConfig
  | InsertionSortConfig
  | MergeSortConfig
  | QuickSortConfig
  | HeapSortConfig
  | ShellSortConfig
  | RadixSortConfig

export const defaultConfigs = {
  bubble: { direction: 'ascending' as const, earlyExit: true },
  shaker: { direction: 'ascending' as const, earlyExit: true },
  selection: { mode: 'min' as const },
  insertion: { search: 'linear' as const, writeStrategy: 'swap' as const },
  merge: { execution: 'recursive' as const, threshold: 10 },
  quick: { pivotStrategy: 'last' as const, partitionScheme: 'lomuto' as const },
  heap: { type: 'max' as const, heapifyMethod: 'floyd' as const },
  shell: { gapSequence: 'shell' as const },
  radix: { base: 10 as const, direction: 'LSD' as const }
} as const

export interface SoundData {
  frequencies: number[] // One per index
  maxValue: number // Maximum value in the array for frequency calculation
  soundType: 'tone' | 'comparison' | 'slide'
}

export interface SortStep {
  array: number[]
  action: SortActionType
  indices: number[]
  description?: string
  soundData?: SoundData
  metadata?: {
    subarrayStart?: number
    subarrayEnd?: number
    pivotIndex?: number
    heapSize?: number
    [key: string]: any
  }
}

export type AlgorithmId =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'counting'
  | 'shell'
  | 'radix'
  | 'shaker'
  | 'custom'

export interface AlgorithmMetadata {
  id: AlgorithmId
  name: string
  description: string
  pseudocode: string
  timeComplexity: {
    best: string
    average: string
    worst: string
  }
  spaceComplexity: string
  sortFunction: (array: number[], config?: any) => SortStep[]
  hasConfigurableOptions: boolean
}

