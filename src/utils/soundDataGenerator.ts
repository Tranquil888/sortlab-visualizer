import type { SortStep, SoundData } from '../algorithms/types'

/**
 * Helper functions to generate sound data for sorting algorithm steps
 */

/**
 * Calculate frequency from array value
 */
export const calculateFrequency = (value: number, maxValue: number, minFreq = 120, maxFreq = 1212): number => {
  if (maxValue === 0) return minFreq
  
  const normalized = value / maxValue
  return minFreq + (normalized * (maxFreq - minFreq))
}

/**
 * Generate sound data for a comparison step
 */
export const generateComparisonSound = (
  array: number[],
  indices: number[],
  maxValue: number
): SoundData => {
  const frequencies = indices.map(index => calculateFrequency(array[index], maxValue))
  
  return {
    frequencies,
    maxValue,
    soundType: 'comparison'
  }
}

/**
 * Generate sound data for a swap step
 */
export const generateSwapSound = (
  array: number[],
  indices: number[],
  maxValue: number
): SoundData => {
  const frequencies = indices.map(index => calculateFrequency(array[index], maxValue))
  
  return {
    frequencies,
    maxValue,
    soundType: 'slide'
  }
}

/**
 * Generate sound data for a move step
 */
export const generateMoveSound = (
  array: number[],
  indices: number[],
  maxValue: number
): SoundData => {
  const frequencies = indices.map(index => calculateFrequency(array[index], maxValue))
  
  return {
    frequencies,
    maxValue,
    soundType: 'tone'
  }
}

/**
 * Generate sound data based on action type
 */
export const generateSoundData = (
  array: number[],
  action: SortStep['action'],
  indices: number[],
  maxValue: number
): SoundData | undefined => {
  // Don't generate sound for actions without indices
  if (indices.length === 0) return undefined
  
  switch (action) {
    case 'compare':
      return generateComparisonSound(array, indices, maxValue)
    
    case 'swap':
      return generateSwapSound(array, indices, maxValue)
    
    case 'move':
    case 'merge':
    case 'partition':
    case 'heapify':
      return generateMoveSound(array, indices, maxValue)
    
    default:
      return undefined
  }
}

/**
 * Add sound data to an existing sort step
 */
export const addSoundToStep = (
  step: SortStep,
  maxValue: number
): SortStep => {
  const soundData = generateSoundData(
    step.array,
    step.action,
    step.indices,
    maxValue
  )
  
  return {
    ...step,
    soundData
  }
}

/**
 * Add sound data to an array of sort steps
 */
export const addSoundToSteps = (
  steps: SortStep[],
  maxValue: number
): SortStep[] => {
  return steps.map(step => addSoundToStep(step, maxValue))
}

/**
 * Get the maximum value from an array of steps for sound calculation
 */
export const getMaxValueFromSteps = (steps: SortStep[]): number => {
  let maxValue = 0
  
  for (const step of steps) {
    const stepMax = Math.max(...step.array)
    if (stepMax > maxValue) {
      maxValue = stepMax
    }
  }
  
  return maxValue
}
