export type SortActionType = 'compare' | 'swap' | 'merge' | 'partition' | 'heapify' | 'move'

export interface SoundData {
  frequencies: number[] // Frequencies to play for each index
  maxValue: number // Maximum value in the array for frequency calculation
  soundType: 'tone' | 'comparison' | 'slide' // Type of sound to play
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
  sortFunction: (array: number[]) => SortStep[]
}

