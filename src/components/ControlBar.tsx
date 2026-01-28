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
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
      {/* Keyboard Shortcuts Help */}
      <div className="mb-3 text-xs text-gray-500 dark:text-gray-400 text-center">
        Keyboard shortcuts: <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">Space</kbd> Play/Pause • 
        <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded mx-1">←/→</kbd> Step • 
        <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded mx-1">Home/End</kbd> Jump • 
        <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded mx-1">R</kbd> New Array
      </div>

      <div className="flex items-center space-x-4">
        {/* Step Backward Button */}
        <button
          onClick={onStepBackward}
          disabled={!canStepBackward}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-600 transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
          aria-label="Step backward"
          title="Step backward (Left arrow)"
        >
          <svg
            className="w-5 h-5 text-gray-700 dark:text-gray-300"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M8.445 14.832A1 1 0 0010 14v-8a1 1 0 00-1.555-.832L3 9.168V6a1 1 0 00-2 0v8a1 1 0 002 0v-3.168l5.445 4z" />
          </svg>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={onPlayPause}
          className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={`${isPlaying ? 'Pause' : 'Play'} (Spacebar)`}
        >
          {isPlaying ? (
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>

        {/* Step Forward Button */}
        <button
          onClick={onStepForward}
          disabled={!canStepForward}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-600 transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
          aria-label="Step forward"
          title="Step forward (Right arrow)"
        >
          <svg
            className="w-5 h-5 text-gray-700 dark:text-gray-300"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M11.555 5.168A1 1 0 0010 6v8a1 1 0 001.555.832L17 10.832V14a1 1 0 002 0V6a1 1 0 00-2 0v3.168l-5.445-4z" />
          </svg>
        </button>

        {/* Progress Bar Container */}
        <div className="flex-1 flex items-center space-x-3">
          {/* Current Step */}
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400 min-w-[3rem] text-right" aria-label="Current step">
            {currentStepIndex + 1}
          </span>

          {/* Progress Bar */}
          <div className="flex-1 relative">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              style={{
                background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${progress}%, #E5E7EB ${progress}%, #E5E7EB 100%)`
              }}
              aria-label="Progress bar"
              title="Click to seek to any step"
            />
          </div>

          {/* Total Steps */}
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400 min-w-[3rem]" aria-label="Total steps">
            {totalSteps}
          </span>
        </div>
      </div>

      {/* Custom styles for range input */}
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #3B82F6;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          transition: all 0.2s ease;
        }

        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #3B82F6;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          transition: all 0.2s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          background: #2563EB;
          transform: scale(1.2);
        }

        .slider::-moz-range-thumb:hover {
          background: #2563EB;
          transform: scale(1.2);
        }

        .slider:focus {
          outline: none;
        }
      `}</style>
    </div>
  )
}
