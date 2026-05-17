interface BarProps {
  value: number
  maxValue: number
  isComparing?: boolean
  isSwapping?: boolean
  isSorted?: boolean
  isPartition?: boolean
  isHeap?: boolean
  isMoving?: boolean
  width: number
  showValue?: boolean
}

export default function Bar({
  value,
  maxValue,
  isComparing = false,
  isSwapping = false,
  isSorted = false,
  isPartition = false,
  isHeap = false,
  isMoving = false,
  width,
  showValue = false,
}: BarProps) {
  const height = maxValue > 0 ? (value / maxValue) * 100 : 0

  let bgColor = 'bg-neutral-500 dark:bg-neutral-600'
  if (isSorted) {
    bgColor = 'bg-neutral-900 dark:bg-neutral-300'
  } else if (isSwapping) {
    bgColor = 'bg-neutral-800 dark:bg-neutral-200'
  } else if (isMoving) {
    bgColor = 'bg-neutral-600 dark:bg-neutral-500'
  } else if (isComparing) {
    bgColor = 'bg-neutral-300 dark:bg-neutral-400'
  } else if (isPartition) {
    bgColor = 'bg-neutral-400 dark:bg-neutral-700'
  } else if (isHeap) {
    bgColor = 'bg-neutral-700 dark:bg-neutral-500'
  }

  return (
    <div className="flex flex-col items-center flex-1 self-stretch" style={{ minWidth: `${width}px`, maxWidth: '100%', height: '100%' }}>
      <div className="flex-1 w-full flex items-end">
        <div
          className={`${bgColor} w-full border border-neutral-600 dark:border-neutral-500`}
          style={{
            height: `${height}%`,
            minHeight: '4px',
          }}
          title={`Value: ${value}`}
        />
      </div>
      {showValue && (
        <span className="mt-1 text-[10px] text-neutral-700 dark:text-neutral-300 font-mono whitespace-nowrap flex-shrink-0">
          {value}
        </span>
      )}
    </div>
  )
}

