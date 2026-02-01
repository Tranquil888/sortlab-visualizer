import type { SoundConfig } from '../utils/audioManager'

/**
 * Default sound configuration for the sorting visualizer
 * Based on the "Sound of Sorting" reference implementation
 */

export const DEFAULT_SOUND_CONFIG: SoundConfig = {
  enabled: false, // Changed to false - sound is OFF by default
  volume: 0.15, // Decreased from 0.3 to 0.15 (50% reduction)
  minFrequency: 120, // Hz - lowest audible frequency
  maxFrequency: 1212, // Hz - high but not annoying
  duration: 150, // milliseconds - short enough for rapid animations
  attack: 10, // milliseconds - quick attack for responsiveness
  decay: 50, // milliseconds - moderate decay
  sustain: 0.7, // 70% sustain level
  release: 100, // milliseconds - smooth release
}

/**
 * Sound presets for different user preferences
 */
export const SOUND_PRESETS = {
  default: DEFAULT_SOUND_CONFIG,
  
  quiet: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.08, // Very quiet
    duration: 100,
  },
  
  loud: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.25, // Still reasonable, not too loud
    duration: 200,
  },
  
  minimal: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.1, // Minimal but audible
    duration: 80,
    attack: 5,
    decay: 20,
    release: 50,
  },
  
  cinematic: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.2, // Reduced from 0.4
    duration: 300,
    attack: 20,
    decay: 100,
    sustain: 0.8,
    release: 150,
  },
} as const

/**
 * Action-specific sound configurations
 */
export const ACTION_SOUND_CONFIGS = {
  compare: {
    waveform: 'sine' as OscillatorType,
    durationMultiplier: 1.0,
    volumeMultiplier: 1.0,
  },
  
  swap: {
    waveform: 'square' as OscillatorType,
    durationMultiplier: 1.2,
    volumeMultiplier: 1.2,
  },
  
  move: {
    waveform: 'triangle' as OscillatorType,
    durationMultiplier: 0.8,
    volumeMultiplier: 0.8,
  },
  
  merge: {
    waveform: 'sawtooth' as OscillatorType,
    durationMultiplier: 1.5,
    volumeMultiplier: 0.9,
  },
  
  partition: {
    waveform: 'sine' as OscillatorType,
    durationMultiplier: 1.3,
    volumeMultiplier: 1.1,
  },
  
  heapify: {
    waveform: 'triangle' as OscillatorType,
    durationMultiplier: 1.1,
    volumeMultiplier: 0.95,
  },
} as const

/**
 * Frequency range configurations for different array sizes
 */
export const getFrequencyRange = (arraySize: number) => {
  // Adjust frequency range based on array size for better audio experience
  if (arraySize <= 10) {
    return { min: 200, max: 800 } // Smaller range for small arrays
  } else if (arraySize <= 50) {
    return { min: 150, max: 1000 } // Medium range
  } else if (arraySize <= 100) {
    return { min: 120, max: 1212 } // Default range
  } else {
    return { min: 100, max: 1500 } // Wider range for large arrays
  }
}

/**
 * Performance settings for different animation speeds
 */
export const getPerformanceSettings = (animationSpeed: number) => {
  // Adjust sound settings based on animation speed to prevent audio overload
  if (animationSpeed < 50) { // Very fast animations
    return {
      maxConcurrentSounds: 2,
      soundThrottleMs: 5,
      durationMultiplier: 0.5,
    }
  } else if (animationSpeed < 200) { // Fast animations
    return {
      maxConcurrentSounds: 3,
      soundThrottleMs: 10,
      durationMultiplier: 0.7,
    }
  } else if (animationSpeed < 500) { // Medium animations
    return {
      maxConcurrentSounds: 4,
      soundThrottleMs: 20,
      durationMultiplier: 0.9,
    }
  } else { // Slow animations
    return {
      maxConcurrentSounds: 6,
      soundThrottleMs: 0,
      durationMultiplier: 1.0,
    }
  }
}

/**
 * Validation functions for sound configuration
 */
export const validateVolume = (volume: number): boolean => {
  return volume >= 0 && volume <= 1
}

export const validateFrequency = (frequency: number): boolean => {
  return frequency >= 20 && frequency <= 20000 // Human hearing range
}

export const validateDuration = (duration: number): boolean => {
  return duration >= 10 && duration <= 2000 // Reasonable duration range
}

/**
 * Helper function to create a safe sound configuration
 */
export const createSafeSoundConfig = (config: Partial<SoundConfig>): SoundConfig => {
  return {
    ...DEFAULT_SOUND_CONFIG,
    ...config,
    volume: validateVolume(config.volume ?? DEFAULT_SOUND_CONFIG.volume) 
      ? config.volume! 
      : DEFAULT_SOUND_CONFIG.volume,
    minFrequency: validateFrequency(config.minFrequency ?? DEFAULT_SOUND_CONFIG.minFrequency)
      ? config.minFrequency!
      : DEFAULT_SOUND_CONFIG.minFrequency,
    maxFrequency: validateFrequency(config.maxFrequency ?? DEFAULT_SOUND_CONFIG.maxFrequency)
      ? config.maxFrequency!
      : DEFAULT_SOUND_CONFIG.maxFrequency,
    duration: validateDuration(config.duration ?? DEFAULT_SOUND_CONFIG.duration)
      ? config.duration!
      : DEFAULT_SOUND_CONFIG.duration,
  }
}
