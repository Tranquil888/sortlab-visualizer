import type { SortStep } from '../algorithms/types'

export interface ValidationResult {
  success: boolean
  message: string
  steps?: SortStep[]
}

export function validateCustomAlgorithm(code: string, testArray: number[]): ValidationResult {
  try {
    // Create a safe execution context
    const customSortFunction = createCustomSortFunction(code)
    
    if (typeof customSortFunction !== 'function') {
      return {
        success: false,
        message: 'Function "customSort" not found or is not a function'
      }
    }

    // Test the algorithm with the provided array
    const steps = customSortFunction(testArray)
    
    if (!Array.isArray(steps)) {
      return {
        success: false,
        message: 'Function must return an array of steps'
      }
    }

    if (steps.length === 0) {
      return {
        success: false,
        message: 'Function must return at least one step'
      }
    }

    // Validate each step
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i]
      
      if (!step || typeof step !== 'object') {
        return {
          success: false,
          message: `Step ${i} is not a valid object`
        }
      }

      if (!Array.isArray(step.array)) {
        return {
          success: false,
          message: `Step ${i} must have an array property`
        }
      }

      if (step.array.length !== testArray.length) {
        return {
          success: false,
          message: `Step ${i} array length must match input array length`
        }
      }

      if (!step.action || typeof step.action !== 'string') {
        return {
          success: false,
          message: `Step ${i} must have a valid action property`
        }
      }

      const validActions = ['compare', 'swap', 'move', 'merge', 'partition', 'heapify']
      if (!validActions.includes(step.action)) {
        return {
          success: false,
          message: `Step ${i} has invalid action "${step.action}". Valid actions: ${validActions.join(', ')}`
        }
      }

      if (!Array.isArray(step.indices)) {
        return {
          success: false,
          message: `Step ${i} must have an indices array`
        }
      }

      // Check if indices are valid
      for (const index of step.indices) {
        if (typeof index !== 'number' || index < 0 || index >= testArray.length) {
          return {
            success: false,
            message: `Step ${i} has invalid index ${index}. Must be between 0 and ${testArray.length - 1}`
          }
        }
      }
    }

    // Check if the final array is sorted
    const finalArray = steps[steps.length - 1].array
    const isSorted = finalArray.every((val: number, i: number) => i === 0 || finalArray[i - 1] <= val)
    
    if (!isSorted) {
      return {
        success: false,
        message: 'Algorithm does not produce a sorted array. The final array must be in ascending order.'
      }
    }

    // Check if the final array contains the same elements as the input (no duplicates or missing elements)
    const sortedInput = [...testArray].sort((a, b) => a - b)
    const sortedOutput = [...finalArray].sort((a, b) => a - b)
    
    const elementsMatch = sortedInput.every((val, i) => val === sortedOutput[i])
    if (!elementsMatch) {
      return {
        success: false,
        message: 'Algorithm does not preserve all elements from the input array. The output must contain exactly the same elements as the input.'
      }
    }

    return {
      success: true,
      message: 'Algorithm is valid! It correctly sorts the array.',
      steps
    }

  } catch (error) {
    return {
      success: false,
      message: `Error executing algorithm: ${error instanceof Error ? error.message : 'Unknown error'}`
    }
  }
}

function createCustomSortFunction(code: string) {
  try {
    // Create a function from the user's code
    const func = new Function('steps', `
      ${code}
      return typeof customSort === 'function' ? customSort : undefined;
    `)
    
    // Execute the function to get the customSort function
    const steps: SortStep[] = []
    return func(steps)
  } catch (error) {
    throw new Error(`Syntax error in code: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}
