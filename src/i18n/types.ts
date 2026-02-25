export type Language = 'en' | 'ru'

export interface Translation {
  header: {
    title: string
    themeToggle: {
      light: string
      dark: string
    }
    languageToggle: string
  }
  controls: {
    title: string
    algorithm: string
    arraySize: string
    arrayDistribution: string
    speed: string
    speedUnit: string
    showBarValues: string
    generateArray: string
    start: string
    pause: string
    step: string
    reset: string
    distributionTypes: {
      random: string
      sorted: string
      nearlySorted: string
      reversed: string
      fewUnique: string
      custom: string
    }
    customArray: {
      title: string
      showButton: string
      hideButton: string
      inputLabel: string
      inputPlaceholder: string
      inputInstructions: string
      applyButton: string
      errors: {
        empty: string
        invalidChars: string
        emptyValue: string
        invalidNumber: string
        outOfRange: string
        tooSmall: string
        tooLarge: string
        noCustomArray: string
      }
    }
  }
  algorithmInfo: {
    timeComplexity: string
    complexityLabels: {
      best: string
      average: string
      worst: string
    }
    space: string
    liveStatistics: string
    comparisons: string
    swapsMoves: string
    pseudocode: string
  }
  visualization: {
    title: string
    actions: {
      compare: string
      swap: string
      move: string
      insert: string
      partition: string
      heapify: string
      found: string
      notFound: string
      default: string
      searchRange: string
      jump: string
    }
  }
  algorithms: {
    [key: string]: {
      name: string
      description: string
    }
  }
  searchingAlgorithms: {
    linear: {
      name: string
      description: string
    }
    binary: {
      name: string
      description: string
    }
    jump: {
      name: string
      description: string
    }
    interpolation: {
      name: string
      description: string
    }
  }
  customAlgorithm: {
    title: string
    description: string
    placeholder: string
    test: string
    testing: string
    visualize: string
    instructions: string
    instruction1: string
    instruction2: string
    instruction3: string
    instruction4: string
    noValidCode: string
    writeAndTest: string
    clickToggle: string
  }
  sound: {
    title: string
    enableSound: string
    beta: string
    volume: string
  }
  advancedSettings: {
    title: string
    resetToDefaults: string
    expand: string
    collapse: string
    show: string
    hide: string
    direction: string
    ascending: string
    descending: string
    earlyExit: string
    mode: string
    minSelection: string
    maxSelection: string
    doubleEnded: string
    searchStrategy: string
    linearSearch: string
    binarySearch: string
    writeStrategy: string
    swap: string
    shift: string
    executionMode: string
    recursive: string
    iterative: string
    insertionSortThreshold: string
    pivotStrategy: string
    firstElement: string
    lastElement: string
    randomElement: string
    medianOfThree: string
    partitionScheme: string
    lomuto: string
    hoare: string
    heapType: string
    maxHeap: string
    minHeap: string
    heapifyMethod: string
    floyd: string
    siftUp: string
    gapSequence: string
    shell: string
    knuth: string
    ciura: string
    base: string
    binary: string
    quaternary: string
    decimal: string
    lsd: string
    msd: string
    incompatibleWarning: string
  }
  notifications: {
    arrayAlreadySorted: string
    arrayAlreadySortedDescription: string
    generateNewArray: string
    dismiss: string
  }
  hub: {
    title: string
    subtitle: string
    footer: {
      builtWith: string
      exploreAlgorithms: string
    }
  }
  categories: {
    sorting: {
      title: string
      description: string
    }
    searching: {
      title: string
      description: string
    }
    dataStructures: {
      title: string
      description: string
    }
    trees: {
      title: string
      description: string
    }
    graphs: {
      title: string
      description: string
    }
    dynamicProgramming: {
      title: string
      description: string
    }
  }
  status: {
    available: string
    comingSoon: string
    planned: string
    visualize: string
  }
  navigation: {
    backToAlgorithms: string
  }
  searching: {
    searchTarget: string
    foundAtIndex: string
    startingSearch: string
    comparisons: string
  }
}
