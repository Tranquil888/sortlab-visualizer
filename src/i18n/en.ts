import type { Translation } from './types'

export const en: Translation = {
  header: {
    title: 'Sorting Algorithm Visualizer',
    themeToggle: {
      light: '☀️ Light',
      dark: '🌙 Dark',
    },
    languageToggle: '🌐 Language',
  },
  controls: {
    title: 'Controls',
    algorithm: 'Algorithm',
    arraySize: 'Array Size',
    arrayDistribution: 'Array Distribution',
    speed: 'Speed',
    speedUnit: 'ms per step',
    showBarValues: 'Show Bar Values',
    generateArray: 'Generate Array',
    start: 'Start',
    pause: 'Pause',
    step: 'Step',
    reset: 'Reset',
    distributionTypes: {
      random: 'Random',
      nearlySorted: 'Nearly Sorted',
      reversed: 'Reversed',
      fewUnique: 'Few Unique',
    },
  },
  algorithmInfo: {
    timeComplexity: 'Time Complexity',
    complexityLabels: {
      best: 'Best',
      average: 'Average',
      worst: 'Worst',
    },
    space: 'Space',
    liveStatistics: 'Live Statistics',
    comparisons: 'Comparisons',
    swapsMoves: 'Swaps/Moves',
    pseudocode: 'Pseudocode',
  },
  visualization: {
    title: 'Visualization',
    actions: {
      compare: 'Comparing',
      swap: 'Swapping',
      move: 'Moving',
      insert: 'Inserting',
      partition: 'Partitioning',
      heapify: 'Heapifying',
    },
  },
  algorithms: {
    bubble: {
      name: 'Bubble Sort',
      description: 'A simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    },
    selection: {
      name: 'Selection Sort',
      description: 'Finds the minimum element from the unsorted portion and places it at the beginning. The algorithm maintains two subarrays: sorted and unsorted.',
    },
    insertion: {
      name: 'Insertion Sort',
      description: 'Builds the sorted array one item at a time by inserting each element into its correct position in the sorted portion.',
    },
    merge: {
      name: 'Merge Sort',
      description: 'A divide-and-conquer algorithm that splits the array in half, recursively sorts both halves, then merges them back together.',
    },
    quick: {
      name: 'Quick Sort',
      description: 'A divide-and-conquer algorithm that picks a pivot element, partitions the array around the pivot, and recursively sorts the subarrays.',
    },
    heap: {
      name: 'Heap Sort',
      description: 'Builds a max heap from the array, then repeatedly extracts the maximum element and places it at the end of the sorted portion.',
    },
    counting: {
      name: 'Counting Sort',
      description: 'A non-comparison sorting algorithm that counts occurrences of each value and uses those counts to determine positions.',
    },
    shell: {
      name: 'Shell Sort',
      description: 'A generalization of insertion sort that allows exchange of items that are far apart. Uses a gap sequence to sort elements at various intervals.',
    },
    radix: {
      name: 'Radix Sort',
      description: 'A non-comparison sorting algorithm that sorts numbers by processing individual digits, from least significant to most significant.',
    },
    shaker: {
      name: 'Shaker Sort',
      description: 'Also known as Cocktail Sort, this is a bidirectional bubble sort that sorts in both directions - left to right, then right to left.',
    },
    custom: {
      name: 'Custom Algorithm',
      description: 'User-defined sorting algorithm implemented in JavaScript',
    },
  },
  customAlgorithm: {
    title: 'Custom Algorithm',
    description: 'Write your own sorting algorithm in JavaScript',
    placeholder: 'Write your JavaScript code here...',
    test: 'Test Algorithm',
    testing: 'Testing...',
    visualize: 'Visualize Algorithm',
    instructions: 'Instructions:',
    instruction1: 'Function name should be "customSort"',
    instruction2: 'Return an array of sorting steps',
    instruction3: 'Each step should include: array, action, indices',
    instruction4: 'Supported actions: compare, swap, move',
    noValidCode: 'No Valid Custom Algorithm',
    writeAndTest: 'Write and test your custom algorithm in the Custom Algorithm panel to visualize it.',
    clickToggle: 'Click the "Custom Algorithm" button in the controls panel to get started.',
  },
}
