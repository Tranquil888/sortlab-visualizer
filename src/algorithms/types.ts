export type SortActionType = 'compare' | 'swap' | 'merge' | 'partition' | 'heapify' | 'move'
export type SearchActionType = 'compare' | 'found' | 'not-found' | 'partition' | 'jump'

// Base configuration interface
export interface BaseAlgorithmConfig {
  // Common settings could be added here in the future
}

// Algorithm-specific configuration interfaces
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

export interface BinarySearchConfig extends BaseAlgorithmConfig {
  // Binary search doesn't need additional config currently
}

export interface JumpSearchConfig extends BaseAlgorithmConfig {
  jumpSize?: number // Optional custom jump size
}

export interface InterpolationSearchConfig extends BaseAlgorithmConfig {
  // Interpolation search doesn't need additional config currently
}

// Union type for all search algorithm configurations
export type SearchAlgorithmConfig = 
  | BinarySearchConfig
  | JumpSearchConfig
  | InterpolationSearchConfig

// Union type for all algorithm configurations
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

// Default configurations for each algorithm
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
  frequencies: number[] // Frequencies to play for each index
  maxValue: number // Maximum value in the array for frequency calculation
  soundType: 'tone' | 'comparison' | 'slide' // Type of sound to play
}

export interface SearchStep {
  array: number[]
  target: number
  action: SearchActionType
  indices: number[] // Indices being compared/searched
  description?: string // Human-readable description
  metadata?: {
    // Search-specific information
    searchRange?: { start: number; end: number }
    midIndex?: number
    jumpIndex?: number
    probeIndex?: number
    foundIndex?: number
    comparisons: number
    [key: string]: any
  }
}

export interface SortStep {
  array: number[]
  action: SortActionType
  indices: number[] // Indices being compared/swapped/moved
  description?: string // Human-readable description
  soundData?: SoundData // Audio data for this step
  metadata?: {
    // Algorithm-specific information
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

export type SearchAlgorithmId =
  | 'linear'
  | 'binary'
  | 'jump'
  | 'interpolation'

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

export interface SearchAlgorithmMetadata {
  id: SearchAlgorithmId
  name: string
  description: string
  pseudocode: string
  timeComplexity: {
    best: string
    average: string
    worst: string
  }
  spaceComplexity: string
  searchFunction: (array: number[], target: number, config?: any) => SearchStep[]
  hasConfigurableOptions: boolean
  requiresSortedArray: boolean
}

