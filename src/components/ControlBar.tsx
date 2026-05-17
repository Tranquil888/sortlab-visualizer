interface ControlBarProps {
  currentStepIndex: number
  totalSteps: number
  isPlaying: boolean
  onStepBackward: () => void
  onPlayPause: () => void
  onStepForward: () => void
  onSeek: (stepIndex: number) => void
}

export default function ControlBar({
  currentStepIndex,
  totalSteps,
  isPlaying,
  onStepBackward,
  onPlayPause,
  onStepForward,
  onSeek,
}: ControlBarProps) {
  const progress = totalSteps > 0 ? (currentStepIndex / (totalSteps - 1)) * 100 : 0
  const canStepBackward = currentStepIndex > 0
  const canStepForward = currentStepIndex < totalSteps - 1

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStepIndex = Math.floor((parseInt(e.target.value) / 100) * (totalSteps - 1))
    onSeek(newStepIndex)
  }

  return (
    <div className="ui-panel">
      <div className="mb-3 text-xs text-neutral-600 dark:text-neutral-400 text-center">
        Keyboard shortcuts: <kbd className="ui-kbd">Space</kbd> Play/Pause •
        <kbd className="ui-kbd mx-1">←/→</kbd> Step •
        <kbd className="ui-kbd mx-1">Home/End</kbd> Jump •
        <kbd className="ui-kbd mx-1">R</kbd> New Array
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onStepBackward}
          disabled={!canStepBackward}
          className="ui-btn p-1 disabled:opacity-40"
          aria-label="Step backward"
          title="Step backward (Left arrow)"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.445 14.832A1 1 0 0010 14v-8a1 1 0 00-1.555-.832L3 9.168V6a1 1 0 00-2 0v8a1 1 0 002 0v-3.168l5.445 4z" />
          </svg>
        </button>

        <button
          onClick={onPlayPause}
          className="ui-btn px-2 py-1"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={`${isPlaying ? 'Pause' : 'Play'} (Spacebar)`}
        >
          {isPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>

        <button
          onClick={onStepForward}
          disabled={!canStepForward}
          className="ui-btn p-1 disabled:opacity-40"
          aria-label="Step forward"
          title="Step forward (Right arrow)"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11.555 5.168A1 1 0 0010 6v8a1 1 0 001.555.832L17 10.832V14a1 1 0 002 0V6a1 1 0 00-2 0v3.168l-5.445-4z" />
          </svg>
        </button>

        <div className="flex flex-1 items-center gap-2">
          <span className="min-w-[3rem] text-right text-sm text-neutral-700 dark:text-neutral-300" aria-label="Current step">
            {currentStepIndex + 1}
          </span>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="ui-range flex-1"
            aria-label="Progress bar"
            title="Click to seek to any step"
          />

          <span className="min-w-[3rem] text-sm text-neutral-700 dark:text-neutral-300" aria-label="Total steps">
            {totalSteps}
          </span>
        </div>
      </div>
    </div>
  )
}
