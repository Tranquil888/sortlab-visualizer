export interface SoundConfig {
  enabled: boolean
  volume: number // 0.0 to 1.0
  minFrequency: number // Hz
  maxFrequency: number // Hz
  duration: number // milliseconds
  attack: number // ADSR attack time (ms)
  decay: number // ADSR decay time (ms)
  sustain: number // ADSR sustain level (0.0 to 1.0)
  release: number // ADSR release time (ms)
}

export interface ActiveOscillator {
  oscillator: OscillatorNode
  gainNode: GainNode
  startTime: number
  duration: number
}

class AudioManager {
  private audioContext: AudioContext | null = null
  private masterGainNode: GainNode | null = null
  private activeOscillators: Map<string, ActiveOscillator> = new Map()
  private isInitialized = false
  private lastSoundTime = 0
  private soundThrottleMs = 5 // Minimum gap between sounds, in ms

  private defaultConfig: SoundConfig = {
    enabled: true,
    volume: 0.3,
    minFrequency: 120,
    maxFrequency: 1212,
    duration: 150,
    attack: 10,
    decay: 50,
    sustain: 0.7,
    release: 100,
  }

  private config: SoundConfig = { ...this.defaultConfig }

  // Browsers block audio until a user gesture.
  async initialize(): Promise<void> {
    if (this.isInitialized) return

    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      
      this.masterGainNode = this.audioContext.createGain()
      this.masterGainNode.gain.value = this.config.volume
      this.masterGainNode.connect(this.audioContext.destination)

      this.isInitialized = true

      console.log('Audio Manager initialized successfully')
    } catch (error) {
      console.error('Failed to initialize audio context:', error)
      throw new Error('Audio initialization failed')
    }
  }

  isReady(): boolean {
    return this.isInitialized && this.audioContext !== null
  }

  updateConfig(newConfig: Partial<SoundConfig>): void {
    this.config = { ...this.config, ...newConfig }
    
    if (this.masterGainNode && 'volume' in newConfig) {
      this.masterGainNode.gain.value = this.config.volume
    }
  }

  getConfig(): SoundConfig {
    return { ...this.config }
  }

  calculateFrequency(value: number, maxValue: number): number {
    if (maxValue === 0) return this.config.minFrequency
    
    const normalized = value / maxValue
    return this.config.minFrequency + (normalized * (this.config.maxFrequency - this.config.minFrequency))
  }

  playTone(value: number, maxValue: number, actionType: string = 'compare'): void {
    if (!this.config.enabled || !this.isReady()) return

    // Throttle rapid sounds to prevent audio overload
    const now = Date.now()
    if (now - this.lastSoundTime < this.soundThrottleMs) {
      return
    }
    this.lastSoundTime = now

    const frequency = this.calculateFrequency(value, maxValue)
    this.playFrequency(frequency, actionType)
  }

  playComparison(value1: number, value2: number, maxValue: number): void {
    if (!this.config.enabled || !this.isReady()) return

    // Throttle rapid sounds to prevent audio overload
    const now = Date.now()
    if (now - this.lastSoundTime < this.soundThrottleMs) {
      return
    }
    this.lastSoundTime = now

    const freq1 = this.calculateFrequency(value1, maxValue)
    const freq2 = this.calculateFrequency(value2, maxValue)
    
    this.playFrequency(freq1, 'compare')
    this.playFrequency(freq2, 'compare')
  }

  playSwap(fromValue: number, toValue: number, maxValue: number): void {
    if (!this.config.enabled || !this.isReady()) return

    // Throttle rapid sounds to prevent audio overload
    const now = Date.now()
    if (now - this.lastSoundTime < this.soundThrottleMs) {
      return
    }
    this.lastSoundTime = now

    const fromFreq = this.calculateFrequency(fromValue, maxValue)
    const toFreq = this.calculateFrequency(toValue, maxValue)
    
    this.playPitchSlide(fromFreq, toFreq)
  }

  private playFrequency(frequency: number, actionType: string): void {
    if (!this.audioContext || !this.masterGainNode) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    switch (actionType) {
      case 'compare':
        oscillator.type = 'sine'
        break
      case 'swap':
        oscillator.type = 'square'
        break
      case 'move':
        oscillator.type = 'triangle'
        break
      default:
        oscillator.type = 'sine'
    }

    oscillator.frequency.value = frequency

    oscillator.connect(gainNode)
    gainNode.connect(this.masterGainNode)

    // ADSR envelope
    const now = this.audioContext.currentTime
    const attackTime = this.config.attack / 1000
    const decayTime = this.config.decay / 1000
    const releaseTime = this.config.release / 1000

    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(1, now + attackTime)

    gainNode.gain.linearRampToValueAtTime(
      this.config.sustain,
      now + attackTime + decayTime
    )

    gainNode.gain.linearRampToValueAtTime(
      0,
      now + attackTime + decayTime + releaseTime
    )

    oscillator.start(now)
    oscillator.stop(now + attackTime + decayTime + releaseTime)

    oscillator.onended = () => {
      oscillator.disconnect()
      gainNode.disconnect()
    }
  }

  private playPitchSlide(fromFreq: number, toFreq: number): void {
    if (!this.audioContext || !this.masterGainNode) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(fromFreq, this.audioContext.currentTime)
    oscillator.frequency.linearRampToValueAtTime(
      toFreq,
      this.audioContext.currentTime + this.config.duration / 1000
    )

    oscillator.connect(gainNode)
    gainNode.connect(this.masterGainNode)

    const now = this.audioContext.currentTime
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(0.8, now + 0.01)
    gainNode.gain.linearRampToValueAtTime(0, now + this.config.duration / 1000)

    oscillator.start(now)
    oscillator.stop(now + this.config.duration / 1000)

    oscillator.onended = () => {
      oscillator.disconnect()
      gainNode.disconnect()
    }
  }

  stopAllSounds(): void {
    this.activeOscillators.forEach((node) => {
      try {
        node.oscillator.stop()
        node.oscillator.disconnect()
        node.gainNode.disconnect()
      } catch (error) {
        // Ignore errors from already stopped oscillators
      }
    })
    this.activeOscillators.clear()
  }

  // Browsers suspend the context after navigation or backgrounding.
  async resumeContext(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume()
    }
  }

  dispose(): void {
    this.stopAllSounds()
    
    if (this.audioContext) {
      this.audioContext.close()
      this.audioContext = null
    }
    
    this.masterGainNode = null
    this.isInitialized = false
  }
}

export const audioManager = new AudioManager()

export type { AudioManager }
