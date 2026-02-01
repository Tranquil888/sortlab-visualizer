# Sorting Algorithm Visualizer

An interactive educational web application that visualizes classic sorting algorithms step-by-step. This tool helps learners understand how each algorithm works internally through animated visualizations.
Video - https://disk.360.yandex.ru/i/y6YQ12LGbeEBYw
## Features

- **10 Sorting Algorithms**: Visualize Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort, Counting Sort, Shell Sort, Radix Sort, and Shaker Sort
- **Interactive Controls**:
  - Choose from multiple sorting algorithms
  - Adjust array size (5-200 elements)
  - Select array distribution type (Random, Nearly Sorted, Reversed, Few Unique)
  - Control animation speed
  - Step through algorithms manually
  - Pause/Resume animations
- **Advanced Algorithm Configuration**:
  - Configure algorithm-specific parameters (pivot strategies, gap sequences, etc.)
  - Choose between different implementation variants
  - Fine-tune algorithm behavior for educational purposes
- **Sound Visualization**:
  - Audio feedback for sorting operations (Beta)
  - Adjustable volume control
  - Enhanced multi-sensory learning experience
- **Internationalization**:
  - Full English and Russian language support
  - Complete interface translation
  - Language toggle functionality
- **Educational Information**:
  - Algorithm descriptions
  - Pseudocode display
  - Time and space complexity information
  - Live statistics (comparisons and swaps/moves)
- **Visual Highlights**:
  - Elements being compared (yellow)
  - Elements being swapped (red)
  - Partition boundaries (blue)
  - Heap operations (purple)
- **Dark Mode**: Toggle between light and dark themes

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Vitest** + React Testing Library for testing

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sortlab-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Running Tests

```bash
npm test
```

## Project Structure

```
sortlab-visualizer/
├── src/
│   ├── algorithms/          # Sorting algorithm implementations
│   │   ├── types.ts        # Type definitions
│   │   ├── *.ts            # Individual algorithm implementations
│   │   └── index.ts        # Algorithm registry
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   ├── ControlsPanel.tsx
│   │   ├── AdvancedSettingsPanel.tsx
│   │   ├── VisualizationCanvas.tsx
│   │   ├── AlgorithmInfoPanel.tsx
│   │   ├── ChangeDetectionNotification.tsx
│   │   └── Bar.tsx
│   ├── i18n/               # Internationalization
│   │   ├── types.ts        # Translation type definitions
│   │   ├── en.ts           # English translations
│   │   ├── ru.ts           # Russian translations
│   │   └── index.ts        # i18n setup and exports
│   ├── utils/              # Utility functions
│   │   ├── arrayGeneration.ts
│   │   ├── arrayChangeDetector.ts
│   │   ├── audioManager.ts
│   │   ├── soundDataGenerator.ts
│   │   └── debounce.ts
│   ├── config/             # Configuration
│   │   ├── defaults.ts
│   │   └── soundConfig.ts
│   ├── styles/             # Global styles
│   │   └── index.css
│   ├── tests/              # Test utilities
│   │   └── setup.ts
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── index.html
└── package.json
```

## How to Add a New Sorting Algorithm

To add a new sorting algorithm to the visualizer:

1. **Create the algorithm file** in `src/algorithms/`:
   - Create a new file, e.g., `mySort.ts`
   - Export a function that takes `array: number[]` and returns `SortStep[]`
   - Each step should include:
     - `array`: The current state of the array
     - `action`: The type of operation ('compare', 'swap', 'move', etc.)
     - `indices`: The indices involved in the operation
     - `description`: Human-readable description (optional)
     - `metadata`: Algorithm-specific information (optional)

Example:
```typescript
import type { SortStep } from './types'

export function mySort(array: number[]): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array] // Clone to avoid mutation
  
  // Your sorting logic here
  // Add steps as the algorithm progresses
  steps.push({
    array: [...arr],
    action: 'compare',
    indices: [i, j],
    description: `Comparing ${arr[i]} and ${arr[j]}`,
  })
  
  return steps
}
```

2. **Add the algorithm to the registry** in `src/algorithms/index.ts`:
   - Import your algorithm function
   - Add metadata entry to the `algorithms` object:
     ```typescript
     mySort: {
       id: 'mySort',
       name: 'My Sort',
       description: 'Description of the algorithm',
       pseudocode: `function mySort(arr):\n  // pseudocode here`,
       timeComplexity: {
         best: 'O(n)',
         average: 'O(n log n)',
         worst: 'O(n²)',
       },
       spaceComplexity: 'O(1)',
       sortFunction: mySort,
     }
     ```

3. **Update the type** in `src/algorithms/types.ts`:
   - Add your algorithm ID to the `AlgorithmId` type:
     ```typescript
     type AlgorithmId = ... | 'mySort'
     ```

4. **Write tests** in `src/algorithms/mySort.test.ts`

That's it! Your algorithm will automatically appear in the dropdown menu.

## Advanced Algorithm Configuration

Many algorithms support advanced configuration options that can be accessed via the "Advanced Settings" panel:

- **Bubble/Shaker Sort**: Choose sorting direction (ascending/descending) and enable early exit optimization
- **Selection Sort**: Select between min selection, max selection, or double-ended selection
- **Insertion Sort**: Choose between linear or binary search, and swap or shift write strategies
- **Merge Sort**: Configure recursive/iterative execution and insertion sort threshold for hybrid optimization
- **Quick Sort**: Select pivot strategy (first, last, random, median-of-three) and partition scheme (Lomuto/Hoare)
- **Heap Sort**: Choose heap type (max/min) and heapify method (Floyd/sift-up)
- **Shell Sort**: Select gap sequence (Shell, Knuth, or Ciura)
- **Radix Sort**: Configure base (2, 4, 10) and processing direction (LSD/MSD)

## Sound Visualization

The application includes beta sound visualization features:

- Audio feedback for compare, swap, and move operations
- Adjustable volume control
- Different tones for different operations
- Enhanced multi-sensory learning experience

## Internationalization

The application supports multiple languages:

- **English**: Full interface translation
- **Russian**: Complete localization including all algorithm descriptions and UI elements
- **Language Toggle**: Easy switching between languages via the header
- **Extensible**: Easy to add new languages by adding translation files

### Adding a New Language

To add a new language:

1. Create a new translation file in `src/i18n/` (e.g., `fr.ts`)
2. Add the language code to the `Language` type in `types.ts`
3. Export the translation from `index.ts`
4. Update the language toggle in `Header.tsx`

## Algorithm Implementation Details

Each algorithm implementation:
- Takes an input array and returns a sequence of steps
- Each step represents a single operation (comparison, swap, etc.)
- Steps are pre-computed, enabling smooth animations and instant pause/resume
- Algorithms are pure functions with no side effects
- Array mutations are done on clones to maintain immutability

## Testing

Tests are written using Vitest and React Testing Library. The test suite includes:
- Algorithm correctness tests (ensures all algorithms produce sorted output)
- Step generation validation (valid indices, preserved array length)
- Component rendering tests

Run tests with:
```bash
npm test
```

## Browser Support

This application works in all modern browsers that support:
- ES2020 JavaScript features
- CSS Grid and Flexbox
- CSS Custom Properties (for theming)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

