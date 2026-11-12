import type { SoundConfig } from '../utils/audioManager'

export const DEFAULT_SOUND_CONFIG: SoundConfig = {
  enabled: false,
  volume: 0.15,
  minFrequency: 120, // Hz
  maxFrequency: 1212, // Hz
  duration: 150, // ms
  attack: 10, // ms
  decay: 50, // ms
  sustain: 0.7, // 0.0 to 1.0
  release: 100, // ms
}

export const SOUND_PRESETS = {
  default: DEFAULT_SOUND_CONFIG,
  
  quiet: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.08,
    duration: 100,
  },
  
  loud: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.25,
    duration: 200,
  },
  
  minimal: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.1,
    duration: 80,
    attack: 5,
    decay: 20,
    release: 50,
  },
  
  cinematic: {
    ...DEFAULT_SOUND_CONFIG,
    volume: 0.2,
    duration: 300,
    attack: 20,
    decay: 100,
    sustain: 0.8,
    release: 150,
  },
} as const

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

export const getFrequencyRange = (arraySize: number) => {
  if (arraySize <= 10) {
    return { min: 200, max: 800 }
  } else if (arraySize <= 50) {
    return { min: 150, max: 1000 }
  } else if (arraySize <= 100) {
    return { min: 120, max: 1212 }
  } else {
    return { min: 100, max: 1500 }
  }
}

export const getPerformanceSettings = (animationSpeed: number) => {
  // Faster animation means less time between sounds, so throttle harder.
  if (animationSpeed < 50) {
    return {
      maxConcurrentSounds: 2,
      soundThrottleMs: 5,
      durationMultiplier: 0.5,
    }
  } else if (animationSpeed < 200) {
    return {
      maxConcurrentSounds: 3,
      soundThrottleMs: 10,
      durationMultiplier: 0.7,
    }
  } else if (animationSpeed < 500) {
    return {
      maxConcurrentSounds: 4,
      soundThrottleMs: 20,
      durationMultiplier: 0.9,
    }
  } else {
    return {
      maxConcurrentSounds: 6,
      soundThrottleMs: 0,
      durationMultiplier: 1.0,
    }
  }
}

export const validateVolume = (volume: number): boolean => {
  return volume >= 0 && volume <= 1
}

export const validateFrequency = (frequency: number): boolean => {
  return frequency >= 20 && frequency <= 20000 // Human hearing range
}

export const validateDuration = (duration: number): boolean => {
  return duration >= 10 && duration <= 2000 // Reasonable duration range
}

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
