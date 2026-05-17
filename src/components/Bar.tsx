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
    bgColor = 'bg-green-600 dark:bg-green-500'
  } else if (isSwapping) {
    bgColor = 'bg-red-600 dark:bg-red-500'
  } else if (isMoving) {
    bgColor = 'bg-orange-500 dark:bg-orange-400'
  } else if (isComparing) {
    bgColor = 'bg-yellow-500 dark:bg-yellow-400'
  } else if (isPartition) {
    bgColor = 'bg-blue-600 dark:bg-blue-500'
  } else if (isHeap) {
    bgColor = 'bg-purple-600 dark:bg-purple-500'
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

