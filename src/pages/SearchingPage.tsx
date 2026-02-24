import { useReducer, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SearchingControlsPanel from '../components/SearchingControlsPanel'
import SearchingVisualizationCanvas from '../components/SearchingVisualizationCanvas'
import ControlBar from '../components/ControlBar'
import SearchingAlgorithmInfoPanel from '../components/SearchingAlgorithmInfoPanel'
import { SortedArrayNotification } from '../components/SortedArrayNotification'
import { generateArray, validateAndParseCustomArray } from '../utils/arrayGeneration'
import { searchAlgorithms, getAllSearchAlgorithmIds } from '../algorithms/searching'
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
import type { SearchAlgorithmId, SearchAlgorithmConfig } from '../algorithms/types'
import type { ArrayType } from '../utils/arrayGeneration'
import type { SearchStep } from '../algorithms/types'
import type { SoundConfig } from '../utils/audioManager'
import { I18nContext, defaultLanguage, translations } from '../i18n'
import type { Language } from '../i18n/types'
import { defaultSearchConfigs } from '../algorithms/searching/types'

interface AppState {
  algorithm: SearchAlgorithmId
  array: number[]
  target: number
  arraySize: number
  arrayType: ArrayType
  steps: SearchStep[]
  currentStepIndex: number
  isPlaying: boolean
  speed: number
  stats: {
    comparisons: number
    foundIndex: number
  }
  isDark: boolean
  showBarValues: boolean
  language: Language
  soundConfig: SoundConfig
  algorithmConfig: SearchAlgorithmConfig
  // Custom array state
  showCustomArray: boolean
  customArrayInput: string
  customArrayData: number[] | null
  customArrayError: string
  // Notification state
  showSortedArrayNotification: boolean
}

type AppAction =
  | { type: 'SET_ALGORITHM'; payload: SearchAlgorithmId }
  | { type: 'SET_TARGET'; payload: number }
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
  | { type: 'SET_SOUND_CONFIG'; payload: Partial<SoundConfig> }
  | { type: 'SET_ALGORITHM_CONFIG'; payload: SearchAlgorithmConfig }
  | { type: 'SHOW_SORTED_ARRAY_NOTIFICATION'; payload: boolean }
  | { type: 'HIDE_SORTED_ARRAY_NOTIFICATION' }
  | { type: 'TOGGLE_CUSTOM_ARRAY' }
  | { type: 'SET_CUSTOM_ARRAY_INPUT'; payload: string }
  | { type: 'SET_CUSTOM_ARRAY_DATA'; payload: number[] | null }
  | { type: 'SET_CUSTOM_ARRAY_ERROR'; payload: string }
  | { type: 'CLEAR_CUSTOM_ARRAY_ERROR' }
  | { type: 'APPLY_CUSTOM_ARRAY'; payload: number[] }

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ALGORITHM': {
      const algorithm = searchAlgorithms[action.payload]
      
      // Auto-select sorted array for non-linear algorithms
      let arrayType = state.arrayType
      if (algorithm.requiresSortedArray && state.arrayType !== 'sorted') {
        arrayType = 'sorted'
      }
      
      const newArray = generateArray(arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.customArrayData || undefined)
      const config = algorithm.hasConfigurableOptions 
        ? defaultSearchConfigs[action.payload as keyof typeof defaultSearchConfigs] as SearchAlgorithmConfig
        : undefined
      const steps = algorithm.searchFunction(newArray, state.target, config)
      
      return {
        ...state,
        algorithm: action.payload,
        arrayType,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
        algorithmConfig: algorithm.hasConfigurableOptions 
          ? defaultSearchConfigs[action.payload as keyof typeof defaultSearchConfigs] as SearchAlgorithmConfig
          : state.algorithmConfig,
      }
    }

    case 'SET_TARGET': {
      const algorithm = searchAlgorithms[state.algorithm]
      const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
      const steps = algorithm.searchFunction(state.array, action.payload, config)
      
      return {
        ...state,
        target: action.payload,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
      }
    }

    case 'GENERATE_ARRAY': {
      const newArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.customArrayData || undefined)
      const algorithm = searchAlgorithms[state.algorithm]
      const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
      const steps = algorithm.searchFunction(newArray, state.target, config)
      
      return {
        ...state,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
        customArrayError: '',
      }
    }

    case 'SET_ARRAY_SIZE': {
      const newArray = generateArray(state.arrayType, action.payload, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.customArrayData || undefined)
      const algorithm = searchAlgorithms[state.algorithm]
      const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
      const steps = algorithm.searchFunction(newArray, state.target, config)
      
      return {
        ...state,
        arraySize: action.payload,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
      }
    }

    case 'SET_ARRAY_TYPE': {
      if (action.payload === 'custom' && !state.customArrayData) {
        return {
          ...state,
          arrayType: action.payload,
          showCustomArray: true,
          customArrayError: translations[state.language].controls.customArray.errors.noCustomArray,
        }
      }
      
      const newArray = generateArray(action.payload, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, action.payload === 'custom' ? state.customArrayData || undefined : undefined)
      const algorithm = searchAlgorithms[state.algorithm]
      const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
      const steps = algorithm.searchFunction(newArray, state.target, config)
      
      return {
        ...state,
        arrayType: action.payload,
        array: newArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
      }
    }

    case 'SET_SPEED':
      return { ...state, speed: action.payload }

    case 'START':
      return { ...state, isPlaying: true }

    case 'PAUSE':
      return { ...state, isPlaying: false }

    case 'STEP': {
      if (state.currentStepIndex < state.steps.length - 1) {
        const nextIndex = state.currentStepIndex + 1
        const step = state.steps[nextIndex]
        const newStats = { ...state.stats }
        
        if (step.metadata?.comparisons !== undefined) {
          newStats.comparisons = step.metadata.comparisons
        }
        
        if (step.metadata?.foundIndex !== undefined) {
          newStats.foundIndex = step.metadata.foundIndex
        }
        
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
        
        const newStats = { comparisons: 0, foundIndex: -1 }
        if (step.metadata?.comparisons !== undefined) {
          newStats.comparisons = step.metadata.comparisons
        }
        if (step.metadata?.foundIndex !== undefined) {
          newStats.foundIndex = step.metadata.foundIndex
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
        
        const newStats = { comparisons: 0, foundIndex: -1 }
        if (step.metadata?.comparisons !== undefined) {
          newStats.comparisons = step.metadata.comparisons
        }
        if (step.metadata?.foundIndex !== undefined) {
          newStats.foundIndex = step.metadata.foundIndex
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
      const initialArray = generateArray(state.arrayType, state.arraySize, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX, state.customArrayData || undefined)
      const algorithm = searchAlgorithms[state.algorithm]
      const steps = algorithm.searchFunction(initialArray, state.target)
      
      return {
        ...state,
        array: initialArray,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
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
          stats: { comparisons: 0, foundIndex: -1 },
        }
      }
      return state
    }

    case 'TICK': {
      if (state.isPlaying && state.currentStepIndex < state.steps.length - 1) {
        const nextIndex = state.currentStepIndex + 1
        const step = state.steps[nextIndex]
        const newStats = { ...state.stats }
        
        if (step.metadata?.comparisons !== undefined) {
          newStats.comparisons = step.metadata.comparisons
        }
        
        if (step.metadata?.foundIndex !== undefined) {
          newStats.foundIndex = step.metadata.foundIndex
        }
        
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

    case 'SET_SOUND_CONFIG': {
      const newSoundConfig = { ...state.soundConfig, ...action.payload }
      audioManager.updateConfig(newSoundConfig)
      return {
        ...state,
        soundConfig: newSoundConfig
      }
    }

    case 'SET_ALGORITHM_CONFIG': {
      const algorithm = searchAlgorithms[state.algorithm]
      const steps = algorithm.searchFunction(state.array, state.target, action.payload)
      
      return {
        ...state,
        algorithmConfig: action.payload,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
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
      const algorithm = searchAlgorithms[state.algorithm]
      const config = algorithm.hasConfigurableOptions ? state.algorithmConfig : undefined
      const steps = algorithm.searchFunction(action.payload, state.target, config)
      
      return {
        ...state,
        arrayType: 'custom',
        array: action.payload,
        arraySize: action.payload.length,
        customArrayData: action.payload,
        steps,
        currentStepIndex: 0,
        isPlaying: false,
        stats: { comparisons: 0, foundIndex: -1 },
        customArrayError: '',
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

    case 'SHOW_SORTED_ARRAY_NOTIFICATION': {
      return {
        ...state,
        showSortedArrayNotification: action.payload
      }
    }

    case 'HIDE_SORTED_ARRAY_NOTIFICATION': {
      return {
        ...state,
        showSortedArrayNotification: false
      }
    }

    default:
      return state
  }
}

function getInitialState(): AppState {
  const initialArray = generateArray('sorted', DEFAULT_ARRAY_SIZE, DEFAULT_ARRAY_MIN, DEFAULT_ARRAY_MAX)
  const initialAlgorithm: SearchAlgorithmId = 'linear'
  const initialTarget = 50
  const algorithm = searchAlgorithms[initialAlgorithm]
  const steps = algorithm.searchFunction(initialArray, initialTarget)

  const isDark = localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  
  const savedLanguage = localStorage.getItem('language') as Language
  const language = savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ru') ? savedLanguage : defaultLanguage
  
  if (isDark) {
    document.documentElement.classList.add('dark')
  }

  return {
    algorithm: initialAlgorithm,
    array: initialArray,
    target: initialTarget,
    arraySize: DEFAULT_ARRAY_SIZE,
    arrayType: 'sorted',
    steps,
    currentStepIndex: 0,
    isPlaying: false,
    speed: DEFAULT_SPEED,
    stats: {
      comparisons: 0,
      foundIndex: -1,
    },
    isDark,
    showBarValues: false,
    language,
    soundConfig: DEFAULT_SOUND_CONFIG,
    algorithmConfig: defaultSearchConfigs.linear as SearchAlgorithmConfig,
    // Custom array state
    showCustomArray: false,
    customArrayInput: '',
    customArrayData: null,
    customArrayError: '',
    // Notification state
    showSortedArrayNotification: false,
  }
}

export default function SearchingPage() {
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

  // Show sorted array notification when algorithm requires it
  useEffect(() => {
    if (algorithm.requiresSortedArray && state.arrayType !== 'sorted' && state.arrayType !== 'nearlySorted') {
      dispatch({ type: 'SHOW_SORTED_ARRAY_NOTIFICATION', payload: true })
    } else {
      dispatch({ type: 'HIDE_SORTED_ARRAY_NOTIFICATION' })
    }
  }, [state.algorithm, state.arrayType])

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
  const algorithm = searchAlgorithms[state.algorithm]
  const algorithmOptions = getAllSearchAlgorithmIds().map((id) => ({
    id: id as SearchAlgorithmId,
    name: searchAlgorithms[id].name,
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

  const handleTargetChange = (target: number) => {
    dispatch({ type: 'SET_TARGET', payload: target })
  }

  const handleGenerateNewArray = () => {
    dispatch({ type: 'GENERATE_ARRAY' })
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

  const handleHideSortedArrayNotification = () => {
    dispatch({ type: 'HIDE_SORTED_ARRAY_NOTIFICATION' })
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
              <SearchingControlsPanel
                algorithm={state.algorithm}
                arraySize={state.arraySize}
                arrayType={state.arrayType}
                target={state.target}
                speed={state.speed}
                onAlgorithmChange={(alg: SearchAlgorithmId) => dispatch({ type: 'SET_ALGORITHM', payload: alg })}
                onArraySizeChange={(size: number) => {
                  const clampedSize = Math.max(MIN_ARRAY_SIZE, Math.min(MAX_ARRAY_SIZE, size))
                  dispatch({ type: 'SET_ARRAY_SIZE', payload: clampedSize })
                }}
                onArrayTypeChange={(type: ArrayType) => dispatch({ type: 'SET_ARRAY_TYPE', payload: type })}
                onTargetChange={handleTargetChange}
                onSpeedChange={(speed: number) => dispatch({ type: 'SET_SPEED', payload: speed })}
                onGenerateArray={handleGenerateNewArray}
                onJumpToStart={() => dispatch({ type: 'JUMP_TO_START' })}
                algorithmOptions={algorithmOptions}
                // Custom array props
                showCustomArray={state.showCustomArray}
                customArrayInput={state.customArrayInput}
                customArrayError={state.customArrayError}
                onToggleCustomArray={handleToggleCustomArray}
                onCustomArrayInputChange={handleCustomArrayInputChange}
                onApplyCustomArray={handleApplyCustomArray}
                requiresSortedArray={algorithm.requiresSortedArray}
              />
            </div>

            {/* Right Column - Visualization and Algorithm Info */}
            <div className="lg:col-span-3 space-y-6">
              {/* Target Display */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Search Target
                </h3>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {state.target}
                </div>
                {state.stats.foundIndex >= 0 && (
                  <div className="mt-2 text-green-600 dark:text-green-400">
                    Found at index {state.stats.foundIndex}
                  </div>
                )}
              </div>

              {/* Visualization Canvas */}
              <SearchingVisualizationCanvas
                array={currentArray}
                currentStep={currentStep}
                showBarValues={state.showBarValues}
                target={state.target}
              />

              {/* Control Bar */}
              <ControlBar
                isPlaying={state.isPlaying}
                currentStepIndex={state.currentStepIndex}
                totalSteps={state.steps.length}
                onPlayPause={() => dispatch({ type: state.isPlaying ? 'PAUSE' : 'START' })}
                onStepForward={() => dispatch({ type: 'STEP' })}
                onStepBackward={() => dispatch({ type: 'STEP_BACKWARD' })}
                onSeek={(stepIndex) => dispatch({ type: 'SEEK_TO_STEP', payload: stepIndex })}
              />

              {/* Sorted Array Notification */}
              {state.showSortedArrayNotification && algorithm.requiresSortedArray && (
                <SortedArrayNotification onDismiss={handleHideSortedArrayNotification} />
              )}

              {/* Algorithm Info Panel */}
              <SearchingAlgorithmInfoPanel
                algorithm={algorithm}
                stats={state.stats}
              />
            </div>
          </div>
        </div>
      </div>
    </I18nContext.Provider>
  )
}
