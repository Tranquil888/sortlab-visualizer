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
      nearlySorted: string
      reversed: string
      fewUnique: string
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
    }
  }
  algorithms: {
    [key: string]: {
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
}
