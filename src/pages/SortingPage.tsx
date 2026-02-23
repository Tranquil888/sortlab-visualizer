import { useReducer, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ControlsPanel from '../components/ControlsPanel'
import VisualizationCanvas from '../components/VisualizationCanvas'
import ControlBar from '../components/ControlBar'
import AlgorithmInfoPanel from '../components/AlgorithmInfoPanel'
import CustomAlgorithmPanel from '../components/CustomAlgorithmPanel'
import AdvancedSettingsPanel from '../components/AdvancedSettingsPanel'
import { ChangeDetectionNotification } from '../components/ChangeDetectionNotification'
import { generateArray, validateAndParseCustomArray } from '../utils/arrayGeneration'
import { algorithms, getAllAlgorithmIds } from '../algorithms'
import {
  DEFAULT_ARRAY_SIZE,
  DEFAULT_SPEED,
  MIN_ARRAY_SIZE,
  MAX_ARRAY_SIZE,
  DEFAULT_ARRAY_MIN,
  DEFAULT_ARRAY_MAX,
} from '../config/defaults'
import { DEFAULT_SOUND_CONFIG } from '../config/soundConfig'
import { audioManager } from '../utils/audioManager'
import type { AlgorithmId, AlgorithmConfig } from '../algorithms/types'
import type { ArrayType } from '../utils/arrayGeneration'
import type { SortStep } from '../algorithms/types'
import type { SoundConfig } from '../utils/audioManager'
import { I18nContext, defaultLanguage, translations } from '../i18n'
import type { Language } from '../i18n/types'
import { validateCustomAlgorithm } from '../utils/customAlgorithmValidator'
import { defaultConfigs } from '../algorithms/types'
import { detectAlgorithmChanges, type ChangeDetectionResult } from '../utils/arrayChangeDetector'

interface AppState {
  algorithm: AlgorithmId
  array: number[]
  arraySize: number
  arrayType: ArrayType
  steps: SortStep[]
  currentStepIndex: number
  isPlaying: boolean
  speed: number
  stats: {
    comparisons: number
    swaps: number
  }
  isDark: boolean
  showBarValues: boolean
  language: Language
  showCustomAlgorithm: boolean
  customAlgorithmCode: string
  customAlgorithmSteps: SortStep[] | null
  isTestingCustomAlgorithm: boolean
  testResult: { success: boolean; message: string } | null
  soundConfig: SoundConfig
  algorithmConfig: AlgorithmConfig
  showAdvancedSettings: boolean
  changeDetection: ChangeDetectionResult | null
  // Custom array state
  showCustomArray: boolean
  customArrayInput: string
  customArrayData: number[] | null
  customArrayError: string
}

type AppAction =
  | { type: 'SET_ALGORITHM'; payload: AlgorithmId }
  | { type: 'GENERATE_ARRAY' }
  | { type: 'SET_ARRAY_SIZE'; payload: number }
  | { type: 'SET_ARRAY_TYPE'; payload: ArrayType }
  | { type: 'SET_SPEED'; payload: number }
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'STEP' }
  | { type: 'STEP_BACKWARD' }
  | { type: 'SEEK_TO_STEP'; payload: number }
  | { type: 'RESET' }
  | { type: 'JUMP_TO_START' }
  | { type: 'TICK' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_SHOW_VALUES' }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'TOGGLE_CUSTOM_ALGORITHM' }
  | { type: 'SET_CUSTOM_ALGORITHM_CODE'; payload: string }
  | { type: 'TEST_CUSTOM_ALGORITHM'; payload: { code: string; testArray: number[] } }
  | { type: 'SET_CUSTOM_ALGORITHM_RESULT'; payload: { success: boolean; message: string; steps?: SortStep[] } }
  | { type: 'USE_CUSTOM_ALGORITHM' }
  | { type: 'SET_SOUND_CONFIG'; payload: Partial<SoundConfig> }
  | { type: 'SET_ALGORITHM_CONFIG'; payload: AlgorithmConfig }
  | { type: 'TOGGLE_ADVANCED_SETTINGS' }
  | { type: 'DETECT_NO_CHANGES'; payload: ChangeDetectionResult | null }
  // Custom array actions
  | { type: 'TOGGLE_CUSTOM_ARRAY' }
  | { type: 'SET_CUSTOM_ARRAY_INPUT'; payload: string }
  | { type: 'APPLY_CUSTOM_ARRAY'; payload: number[] }
  | { type: 'CLEAR_CUSTOM_ARRAY_ERROR' }
  | { type: 'SET_CUSTOM_ARRAY_ERROR'; payload: string }

// Sound generation function (moved outside component for reducer access)
const playStepSound = (step: SortStep, soundConfig: SoundConfig) => {
  if (!soundConfig.enabled || !audioManager.isReady() || !step.soundData) {
    return
  }

  const { frequencies, soundType, maxValue } = step.soundData

  switch (soundType) {
    case 'comparison':
      if (frequencies.length >= 2) {
        audioManager.playComparison(
          Math.round(frequencies[0]),
          Math.round(frequencies[1]),
          maxValue
        )
      }
      break
    
    case 'slide':
      if (frequencies.length >= 2) {
        audioManager.playSwap(
          Math.round(frequencies[0]),
          Math.round(frequencies[1]),
          maxValue
        )
      }
      break
    
    case 'tone':
      if (frequencies.length >= 1) {
        audioManager.playTone(
          Math.round(frequencies[0]),
          maxValue,
          step.action
        )
      }
      break
  }
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ALGORITHM': {
      const newArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.customArrayData || undefined)
      let steps: SortStep[]
      
      if (action.payload === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, newArray)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm with configuration
        const algorithm = algorithms[action.payload]
        const config = algorithm.hasConfigurableOptions 
          ? defaultConfigs[action.payload as keyof typeof defaultConfigs] as AlgorithmConfig
          : undefined
        steps = algorithm.sortFunction(newArray, config)
      }
      
      return {
        ...state,
        algorithm: action.payload,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        algorithmConfig: algorithms[action.payload].hasConfigurableOptions 
          ? defaultConfigs[action.payload as keyof typeof defaultConfigs] as AlgorithmConfig
          : state.algorithmConfig,
        changeDetection: null,
      }
    }

    case 'GENERATE_ARRAY': {
      // Generate new array based on current array type
      // Always preserve custom array data for later use
      const newArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.arrayType === 'custom' ? state.customArrayData || undefined : undefined)
      let steps: SortStep[]
      
      if (state.algorithm === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, newArray)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm with configuration
        const algorithm = algorithms[state.algorithm]
        const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
        steps = algorithm.sortFunction(newArray, config)
      }
      
      return {
        ...state,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        changeDetection: null,
        // Never clear custom array data - preserve it for the entire session
        customArrayError: '',
      }
    }

    case 'SET_ARRAY_SIZE': {
      // Generate new array with new size
      // Always preserve custom array data for later use
      const newArray = generateArray(state.arrayType, action.payload, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.arrayType === 'custom' ? state.customArrayData || undefined : undefined)
      let steps: SortStep[]
      
      if (state.algorithm === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, newArray)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm with configuration
        const algorithm = algorithms[state.algorithm]
        const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
        steps = algorithm.sortFunction(newArray, config)
      }
      
      return {
        ...state,
        arraySize: action.payload,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        // Never clear custom array data - preserve it for the entire session
      }
    }

    case 'SET_ARRAY_TYPE': {
      // If switching to custom array type but no custom array data exists, show error message and panel
      if (action.payload === 'custom' && !state.customArrayData) {
        return {
          ...state,
          arrayType: action.payload,
          showCustomArray: true,
          customArrayError: translations[state.language].controls.customArray.errors.noCustomArray,
        }
      }
      
      // Generate new array based on selected type
      // Always preserve custom array data for later use
      const newArray = generateArray(action.payload, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, action.payload === 'custom' ? state.customArrayData || undefined : undefined)
      let steps: SortStep[]
      
      if (state.algorithm === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, newArray)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm with configuration
        const algorithm = algorithms[state.algorithm]
        const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
        steps = algorithm.sortFunction(newArray, config)
      }
      
      return {
        ...state,
        arrayType: action.payload,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        changeDetection: null,
        // Never clear custom array data - preserve it for the entire session
      }
    }

    case 'SET_SPEED':
      return { ...state, speed: action.payload }

    case 'START': {
      // Perform change detection before starting
      const changeDetection = detectAlgorithmChanges(
        state.array, 
        state.algorithm, 
        algorithms[state.algorithm].hasConfigurableOptions ? state.algorithmConfig : undefined
      )
      
      return { 
        ...state, 
        isPlaying: true,
        changeDetection
      }
    }

    case 'PAUSE':
      return { ...state, isPlaying: false }

    case 'STEP': {
      if (state.currentStepIndex < state.steps.length - 1) {
        const nextIndex = state.currentStepIndex + 1
        const step = state.steps[nextIndex]
        const newStats = { ...state.stats }
        if (step.action === 'compare') {
          newStats.comparisons++
        }
        if (step.action === 'swap' || step.action === 'move') {
          newStats.swaps++
        }
        
        // Play sound for this step
        setTimeout(() => playStepSound(step, state.soundConfig), 0)
        
        return {
          ...state,
          currentStepIndex: nextIndex,
          array: step.array,
          stats: newStats,
        }
      }
      return { ...state, isPlaying: false }
    }

    case 'STEP_BACKWARD': {
      if (state.currentStepIndex > 0) {
        const prevIndex = state.currentStepIndex - 1
        const step = state.steps[prevIndex]
        
        // Recalculate stats up to the previous step
        const newStats = { comparisons: 0, swaps: 0 }
        for (let i = 0; i <= prevIndex; i++) {
          const currentStep = state.steps[i]
          if (currentStep.action === 'compare') {
            newStats.comparisons++
          }
          if (currentStep.action === 'swap' || currentStep.action === 'move') {
            newStats.swaps++
          }
        }
        
        return {
          ...state,
          currentStepIndex: prevIndex,
          array: step.array,
          stats: newStats,
          isPlaying: false,
        }
      }
      return state
    }

    case 'SEEK_TO_STEP': {
      const targetIndex = Math.max(0, Math.min(action.payload, state.steps.length - 1))
      if (targetIndex !== state.currentStepIndex) {
        const step = state.steps[targetIndex]
        
        // Recalculate stats up to the target step
        const newStats = { comparisons: 0, swaps: 0 }
        for (let i = 0; i <= targetIndex; i++) {
          const currentStep = state.steps[i]
          if (currentStep.action === 'compare') {
            newStats.comparisons++
          }
          if (currentStep.action === 'swap' || currentStep.action === 'move') {
            newStats.swaps++
          }
        }
        
        return {
          ...state,
          currentStepIndex: targetIndex,
          array: step.array,
          stats: newStats,
          isPlaying: false,
        }
      }
      return state
    }

    case 'RESET': {
      // Reset to initial array based on current array type
      // Always preserve custom array data for later use
      const initialArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.arrayType === 'custom' ? state.customArrayData || undefined : undefined)
      let steps: SortStep[]
      
      if (state.algorithm === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, initialArray)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm
        const algorithm = algorithms[state.algorithm]
        steps = algorithm.sortFunction(initialArray)
      }
      
      return {
        ...state,
        array: initialArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        // Never clear custom array data - preserve it for the entire session
      }
    }

    case 'JUMP_TO_START': {
      if (state.steps.length > 0) {
        const firstStep = state.steps[0]
        return {
          ...state,
          currentStepIndex: 0,
          array: firstStep.array,
          isPlaying: false,
          stats: { comparisons: 0, swaps: 0 },
        }
      }
      return state
    }

    case 'TICK': {
      if (state.isPlaying && state.currentStepIndex < state.steps.length - 1) {
        const nextIndex = state.currentStepIndex + 1
        const step = state.steps[nextIndex]
        const newStats = { ...state.stats }
        if (step.action === 'compare') {
          newStats.comparisons++
        }
        if (step.action === 'swap' || step.action === 'move') {
          newStats.swaps++
        }
        
        // Play sound for this step
        setTimeout(() => playStepSound(step, state.soundConfig), 0)
        
        return {
          ...state,
          currentStepIndex: nextIndex,
          array: step.array,
          stats: newStats,
        }
      }
      return { ...state, isPlaying: false }
    }

    case 'TOGGLE_THEME': {
      const newIsDark = !state.isDark
      if (newIsDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      return { ...state, isDark: newIsDark }
    }

    case 'TOGGLE_SHOW_VALUES':
      return { ...state, showBarValues: !state.showBarValues }

    case 'SET_LANGUAGE':
      return { ...state, language: action.payload }

    case 'TOGGLE_CUSTOM_ALGORITHM':
      return { ...state, showCustomAlgorithm: !state.showCustomAlgorithm }

    case 'SET_CUSTOM_ALGORITHM_CODE':
      return { ...state, customAlgorithmCode: action.payload }

    case 'TEST_CUSTOM_ALGORITHM': {
      return { ...state, isTestingCustomAlgorithm: true, testResult: null }
    }

    case 'SET_CUSTOM_ALGORITHM_RESULT': {
      return {
        ...state,
        isTestingCustomAlgorithm: false,
        testResult: { success: action.payload.success, message: action.payload.message },
        customAlgorithmSteps: action.payload.steps || null
      }
    }

    case 'USE_CUSTOM_ALGORITHM': {
      if (!state.customAlgorithmSteps) {
        return state
      }
      
      const newArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX)
      // Re-run the custom algorithm with the new array
      const result = validateCustomAlgorithm(state.customAlgorithmCode, newArray)
      
      if (result.success && result.steps) {
        return {
          ...state,
          algorithm: 'custom',
          array: newArray,
          steps: result.steps,
          currentStepIndex: 0,
          isPlaying: false,
          stats: { comparisons: 0, swaps: 0 },
          showCustomAlgorithm: false // Hide the custom panel when using the algorithm
        }
      }
      
      return state
    }

    case 'SET_SOUND_CONFIG': {
      const newSoundConfig = { ...state.soundConfig, ...action.payload }
      
      // Update audio manager configuration
      audioManager.updateConfig(newSoundConfig)
      
      return {
        ...state,
        soundConfig: newSoundConfig
      }
    }

    case 'SET_ALGORITHM_CONFIG': {
      const algorithm = algorithms[state.algorithm]
      const steps = algorithm.sortFunction(state.array, action.payload)
      
      return {
        ...state,
        algorithmConfig: action.payload,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        changeDetection: null,
      }
    }

    case 'TOGGLE_ADVANCED_SETTINGS': {
      return {
        ...state,
        showAdvancedSettings: !state.showAdvancedSettings
      }
    }

    case 'DETECT_NO_CHANGES': {
      return {
        ...state,
        changeDetection: action.payload
      }
    }

    // Custom array actions
    case 'TOGGLE_CUSTOM_ARRAY': {
      return {
        ...state,
        showCustomArray: !state.showCustomArray,
        customArrayError: state.showCustomArray ? '' : state.customArrayError
      }
    }

    case 'SET_CUSTOM_ARRAY_INPUT': {
      return {
        ...state,
        customArrayInput: action.payload,
        customArrayError: ''
      }
    }

    case 'APPLY_CUSTOM_ARRAY': {
      let steps: SortStep[]
      
      if (state.algorithm === 'custom' && state.customAlgorithmCode) {
        // Use custom algorithm if available
        const result = validateCustomAlgorithm(state.customAlgorithmCode, action.payload)
        steps = result.success && result.steps ? result.steps : []
      } else {
        // Use built-in algorithm with configuration
        const algorithm = algorithms[state.algorithm]
        const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
        steps = algorithm.sortFunction(action.payload, config)
      }
      
      return {
        ...state,
        arrayType: 'custom',
        array: action.payload,
        arraySize: action.payload.length,
        customArrayData: action.payload,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, swaps: 0 },
        customArrayError: '',
        changeDetection: null,
      }
    }

    case 'CLEAR_CUSTOM_ARRAY_ERROR': {
      return {
        ...state,
        customArrayError: ''
      }
    }

    case 'SET_CUSTOM_ARRAY_ERROR': {
      return {
        ...state,
        customArrayError: action.payload
      }
    }

    default:
      return state
  }
}

function getInitialState(): AppState {
  const initialArray = generateArray('random', DEFAULT_ARRAY_SIZE, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX)
  const initialAlgorithm: AlgorithmId = 'bubble'
  const algorithm = algorithms[initialAlgorithm]
  const steps = algorithm.sortFunction(initialArray)

  // Check if dark mode is preferred
  const isDark = localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  
  // Check if language is saved in localStorage
  const savedLanguage = localStorage.getItem('language') as Language
  const language = savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ru') ? savedLanguage : defaultLanguage
  
  if (isDark) {
    document.documentElement.classList.add('dark')
  }

  const defaultCode = `// Write your sorting algorithm in JavaScript
// Your function should take an array of numbers and return a sorted array
// Example:

function customSort(arr) {
  const steps = []
  const array = [...arr] // Create a copy
  
  // Your sorting logic here
  // Add steps for visualization:
  // steps.push({
  //   array: [...array],
  //   action: 'compare',
  //   indices: [i, j],
  //   description: 'Comparing elements'
  // })
  
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      steps.push({
        array: [...array],
        action: 'compare',
        indices: [j, j + 1],
        description: \`Comparing \${array[j]} and \${array[j + 1]}\`
      })
      
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]]
        steps.push({
          array: [...array],
          action: 'swap',
          indices: [j, j + 1],
          description: \`Swapping \${array[j + 1]} and \${array[j]}\`
        })
      }
    }
  }
  
  return steps
}`

  return {
    algorithm: initialAlgorithm,
    array: initialArray,
    arraySize: DEFAULT_ARRAY_SIZE,
    arrayType: 'random',
    steps,
    currentStepIndex: 0,
    isPlaying: false,
    speed: DEFAULT_SPEED,
    stats: {
      comparisons: 0,
      swaps: 0,
    },
    isDark,
    showBarValues: false,
    language,
    showCustomAlgorithm: false,
    customAlgorithmCode: defaultCode,
    customAlgorithmSteps: null,
    isTestingCustomAlgorithm: false,
    testResult: null,
    soundConfig: DEFAULT_SOUND_CONFIG,
    algorithmConfig: defaultConfigs.bubble as AlgorithmConfig,
    showAdvancedSettings: false,
    changeDetection: null,
    // Custom array state
    showCustomArray: false,
    customArrayInput: '',
    customArrayData: null,
    customArrayError: '',
  }
}

export default function SortingPage() {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialState)
  const intervalRef = useRef<number | null>(null)

  // Initialize audio manager on first user interaction
  useEffect(() => {
    const handleUserInteraction = async () => {
      if (!audioManager.isReady()) {
        try {
          await audioManager.initialize()
          await audioManager.resumeContext()
        } catch (error) {
          console.warn('Failed to initialize audio:', error)
        }
      }
    }

    // Add event listeners for user interaction
    document.addEventListener('click', handleUserInteraction, { once: true })
    document.addEventListener('keydown', handleUserInteraction, { once: true })

    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
    }
  }, [])

  // Initialize audio manager with current config
  useEffect(() => {
    if (audioManager.isReady()) {
      audioManager.updateConfig(state.soundConfig)
    }
  }, [state.soundConfig])

  // Animation loop
  useEffect(() => {
    if (state.isPlaying) {
      intervalRef.current = window.setInterval(() => {
        dispatch({ type: 'TICK' })
      }, state.speed)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [state.isPlaying, state.speed])

  const currentStep = state.steps[state.currentStepIndex]
  const currentArray = currentStep?.array || state.array
  const algorithm = algorithms[state.algorithm]
  const algorithmOptions = getAllAlgorithmIds().map((id) => ({
    id: id as AlgorithmId,
    name: algorithms[id].name,
  }))

  const handleThemeToggle = () => {
    dispatch({ type: 'TOGGLE_THEME' })
    const newIsDark = !state.isDark
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  const handleLanguageChange = (language: Language) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language })
    localStorage.setItem('language', language)
  }

  const handleTestCustomAlgorithm = () => {
    const testArray = generateArray('random', 10, 1, 100)
    dispatch({ type: 'TEST_CUSTOM_ALGORITHM', payload: { code: state.customAlgorithmCode, testArray } })
    
    // Validate the algorithm
    const result = validateCustomAlgorithm(state.customAlgorithmCode, testArray)
    dispatch({ 
      type: 'SET_CUSTOM_ALGORITHM_RESULT', 
      payload: { 
        success: result.success, 
        message: result.message,
        steps: result.steps
      } 
    })
  }

  const handleCustomAlgorithmCodeChange = (code: string) => {
    dispatch({ type: 'SET_CUSTOM_ALGORITHM_CODE', payload: code })
  }

  const handleUseCustomAlgorithm = () => {
    dispatch({ type: 'USE_CUSTOM_ALGORITHM' })
  }

  const handleAlgorithmConfigChange = (config: AlgorithmConfig) => {
    dispatch({ type: 'SET_ALGORITHM_CONFIG', payload: config })
  }

  const handleToggleAdvancedSettings = () => {
    dispatch({ type: 'TOGGLE_ADVANCED_SETTINGS' })
  }

  const handleChangeDetectionDismiss = () => {
    dispatch({ type: 'DETECT_NO_CHANGES', payload: null })
  }

  const handleGenerateNewArray = () => {
    dispatch({ type: 'GENERATE_ARRAY' })
    dispatch({ type: 'DETECT_NO_CHANGES', payload: null })
  }

  // Custom array handlers
  const handleToggleCustomArray = () => {
    dispatch({ type: 'TOGGLE_CUSTOM_ARRAY' })
  }

  const handleCustomArrayInputChange = (input: string) => {
    dispatch({ type: 'SET_CUSTOM_ARRAY_INPUT', payload: input })
  }

  const handleApplyCustomArray = () => {
    const result = validateAndParseCustomArray(state.customArrayInput)
    
    if (result.success) {
      dispatch({ type: 'APPLY_CUSTOM_ARRAY', payload: result.array })
    } else {
      dispatch({ type: 'SET_CUSTOM_ARRAY_ERROR', payload: result.error })
    }
  }

  const handleClearCustomArrayError = () => {
    dispatch({ type: 'CLEAR_CUSTOM_ARRAY_ERROR' })
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in input fields
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      switch (e.key) {
        case ' ':
          e.preventDefault()
          dispatch({ type: state.isPlaying ? 'PAUSE' : 'START' })
          break
        case 'ArrowLeft':
          e.preventDefault()
          dispatch({ type: 'STEP_BACKWARD' })
          break
        case 'ArrowRight':
          e.preventDefault()
          dispatch({ type: 'STEP' })
          break
        case 'Home':
          e.preventDefault()
          dispatch({ type: 'JUMP_TO_START' })
          break
        case 'End':
          e.preventDefault()
          dispatch({ type: 'SEEK_TO_STEP', payload: state.steps.length - 1 })
          break
        case 'r':
        case 'R':
          e.preventDefault()
          dispatch({ type: 'RESET' })
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [state.isPlaying, state.steps.length])

  return (
    <I18nContext.Provider value={{ language: state.language, t: translations[state.language], setLanguage: handleLanguageChange }}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header isDark={state.isDark} onThemeToggle={handleThemeToggle} />
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Back to Hub Link */}
          <div className="mb-4">
            <Link 
              to="/" 
              className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Algorithms
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Controls */}
            <div className="lg:col-span-1">
              <ControlsPanel
                algorithm={state.algorithm}
                arraySize={state.arraySize}
                arrayType={state.arrayType}
                speed={state.speed}
                isPlaying={state.isPlaying}
                showBarValues={state.showBarValues}
                soundConfig={state.soundConfig}
                onAlgorithmChange={(alg) => dispatch({ type: 'SET_ALGORITHM', payload: alg })}
                onArraySizeChange={(size) => {
                  const clampedSize = Math.max(MIN_ARRAY_SIZE, Math.min(MAX_ARRAY_SIZE, size))
                  dispatch({ type: 'SET_ARRAY_SIZE', payload: clampedSize })
                }}
                onArrayTypeChange={(type) => dispatch({ type: 'SET_ARRAY_TYPE', payload: type })}
                onSpeedChange={(speed) => dispatch({ type: 'SET_SPEED', payload: speed })}
                onGenerateArray={() => dispatch({ type: 'GENERATE_ARRAY' })}
                onJumpToStart={() => dispatch({ type: 'JUMP_TO_START' })}
                onShowBarValuesChange={() => dispatch({ type: 'TOGGLE_SHOW_VALUES' })}
                onSoundConfigChange={(config) => dispatch({ type: 'SET_SOUND_CONFIG', payload: config })}
                algorithmOptions={algorithmOptions}
                onToggleCustomAlgorithm={() => dispatch({ type: 'TOGGLE_CUSTOM_ALGORITHM' })}
                showCustomAlgorithm={state.showCustomAlgorithm}
                onToggleAdvancedSettings={handleToggleAdvancedSettings}
                showAdvancedSettings={state.showAdvancedSettings}
                hasConfigurableOptions={algorithms[state.algorithm].hasConfigurableOptions}
                // Custom array props
                showCustomArray={state.showCustomArray}
                customArrayInput={state.customArrayInput}
                customArrayError={state.customArrayError}
                onToggleCustomArray={handleToggleCustomArray}
                onCustomArrayInputChange={handleCustomArrayInputChange}
                onApplyCustomArray={handleApplyCustomArray}
                onClearCustomArrayError={handleClearCustomArrayError}
              />
            </div>

            {/* Right Column - Visualization and Algorithm Info */}
            <div className="lg:col-span-3 space-y-6">
              {/* Visualization Canvas */}
              <VisualizationCanvas
                array={currentArray}
                currentStep={currentStep}
                showBarValues={state.showBarValues}
              />

              {/* Control Bar */}
              <ControlBar
                isPlaying={state.isPlaying}
                currentStepIndex={state.currentStepIndex}
                totalSteps={state.steps.length}
                onStepForward={() => dispatch({ type: 'STEP' })}
                onStepBackward={() => dispatch({ type: 'STEP_BACKWARD' })}
                onSeek={(stepIndex: number) => dispatch({ type: 'SEEK_TO_STEP', payload: stepIndex })}
                onPlayPause={() => dispatch({ type: state.isPlaying ? 'PAUSE' : 'START' })}
              />

              {/* Advanced Settings Panel */}
              {state.showAdvancedSettings && algorithms[state.algorithm].hasConfigurableOptions && (
                <AdvancedSettingsPanel
                  algorithm={state.algorithm}
                  config={state.algorithmConfig}
                  onConfigChange={handleAlgorithmConfigChange}
                  isVisible={state.showAdvancedSettings}
                />
              )}

              {/* Custom Algorithm Panel */}
              {state.showCustomAlgorithm && (
                <CustomAlgorithmPanel
                  code={state.customAlgorithmCode}
                  isTesting={state.isTestingCustomAlgorithm}
                  testResult={state.testResult}
                  onCodeChange={handleCustomAlgorithmCodeChange}
                  onTestAlgorithm={handleTestCustomAlgorithm}
                  onUseCustomAlgorithm={handleUseCustomAlgorithm}
                  isVisible={state.showCustomAlgorithm}
                />
              )}

              {/* Algorithm Info Panel */}
              <AlgorithmInfoPanel
                algorithm={algorithm}
                comparisons={state.stats.comparisons}
                swaps={state.stats.swaps}
                isCustomAlgorithm={state.algorithm === 'custom'}
                hasValidCustomCode={state.customAlgorithmSteps !== null}
              />

              {/* Change Detection Notification */}
              {state.changeDetection && (
                <ChangeDetectionNotification
                  detection={state.changeDetection}
                  onDismiss={handleChangeDetectionDismiss}
                  onGenerateNewArray={handleGenerateNewArray}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </I18nContext.Provider>
  )
}
