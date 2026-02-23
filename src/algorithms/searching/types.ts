export type SearchActionType = 'compare' | 'found' | 'not-found' | 'partition' | 'jump'

// Base configuration interface for searching algorithms
export interface BaseSearchAlgorithmConfig {
  // Common settings could be added here in the future
}

// Algorithm-specific configuration interfaces
export interface BinarySearchConfig extends BaseSearchAlgorithmConfig {
  // Binary search doesn't need additional config currently
}

export interface JumpSearchConfig extends BaseSearchAlgorithmConfig {
  jumpSize?: number // Optional custom jump size
}

export interface InterpolationSearchConfig extends BaseSearchAlgorithmConfig {
  // Interpolation search doesn't need additional config currently
}

// Union type for all search algorithm configurations
export type SearchAlgorithmConfig = 
  | BinarySearchConfig
  | JumpSearchConfig
  | InterpolationSearchConfig

// Default configurations for each search algorithm
export const defaultSearchConfigs = {
  linear: {} as any,
  binary: {} as BinarySearchConfig,
  jump: { jumpSize: undefined } as JumpSearchConfig,
  interpolation: {} as InterpolationSearchConfig
} as const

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

export type SearchAlgorithmId =
  | 'linear'
  | 'binary'
  | 'jump'
  | 'interpolation'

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
