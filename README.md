# AlgoSmith - Algorithm Visualizer Hub

An interactive educational web application that visualizes classic algorithms and data structures step-by-step. This comprehensive tool helps learners understand how different algorithms work internally through animated visualizations.

## Features

### 🏠 **Multi-Algorithm Platform**
- **Algorithm Hub**: Central dashboard with categorized algorithm collections
- **Sorting Algorithms**: Complete visualizations of Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort, Counting Sort, Shell Sort, Radix Sort, and Shaker Sort
- **Future Categories**: Framework for Searching Algorithms, Data Structures, Trees, Graphs, Dynamic Programming, and Geometric Algorithms
- **Direct Navigation**: Quick access between different algorithm visualizations

### 🎮 **Interactive Controls**
- Choose from multiple sorting algorithms
- Adjust array size (5-200 elements)
- Select array distribution type (Random, Nearly Sorted, Reversed, Few Unique, Custom)
- Control animation speed with step-by-step playback
- Full playback controls (Play/Pause, Step Forward/Backward, Jump to Start/End)
- Progress bar with seek functionality

### ⚙️ **Advanced Algorithm Configuration**
- Configure algorithm-specific parameters (pivot strategies, gap sequences, etc.)
- Choose between different implementation variants
- Fine-tune algorithm behavior for educational purposes
- Custom algorithm support with JavaScript code editor

### 🔊 **Sound Visualization**
- Audio feedback for sorting operations (Beta)
- Adjustable volume control
- Different tones for different operations
- Enhanced multi-sensory learning experience

### 🌍 **Internationalization**
- Full English and Russian language support
- Complete interface translation
- Language toggle functionality with emoji indicators
- Extensible framework for adding new languages

### 📚 **Educational Information**
- Algorithm descriptions and complexity analysis
- Pseudocode display for each algorithm
- Time and space complexity information
- Live statistics (comparisons and swaps/moves)
- Custom algorithm testing and validation

### 🎨 **Visual Highlights**
- Elements being compared (yellow)
- Elements being swapped (red)
- Sorted elements (green)
- Partition boundaries (blue)
- Heap operations (purple)
- Smooth animations with configurable speed

### 🌓 **Theme System**
- Toggle between light and dark themes
- Persistent theme preference
- Consistent styling across all pages
- Emoji-based theme toggle buttons

## Tech Stack

- **React 18** with TypeScript for type safety
- **React Router DOM** for multi-page navigation
- **Vite** for fast development and building
- **Tailwind CSS** for responsive styling
- **Vitest** + React Testing Library for testing

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd AlgoSmith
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
AlgoSmith/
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
│   │   ├── CustomAlgorithmPanel.tsx
│   │   ├── Bar.tsx
│   │   ├── ControlBar.tsx
│   │   └── Hub/             # Hub page components
│   │       └── AlgorithmCategory.tsx
│   ├── pages/              # Page components
│   │   ├── HubPage.tsx     # Main algorithm hub
│   │   └── SortingPage.tsx  # Sorting visualizer
│   ├── router/             # Routing configuration
│   │   └── index.tsx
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
│   ├── App.tsx             # Main application component with routing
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
   - Add metadata entry to the `algorithms` object with ID, name, description, pseudocode, and complexity information

3. **Update the type** in `src/algorithms/types.ts`:
   - Add your algorithm ID to the `AlgorithmId` type

4. **Write tests** in `src/algorithms/mySort.test.ts`

## Adding New Algorithm Categories

The hub supports expanding to new algorithm categories:

1. **Update HubPage.tsx**: Add new category to the `algorithmCategories` array
2. **Create new page components**: Follow the pattern of `SortingPage.tsx`
3. **Update routing**: Add new routes in `src/router/index.tsx`
4. **Add navigation links**: Update `AlgorithmCategory.tsx` for proper routing

## Advanced Algorithm Configuration

Many algorithms support advanced configuration options:

- **Bubble/Shaker Sort**: Sorting direction and early exit optimization
- **Selection Sort**: Min/max selection or double-ended selection
- **Insertion Sort**: Linear/binary search and swap/shift strategies
- **Merge Sort**: Recursive/iterative execution and hybrid optimization
- **Quick Sort**: Pivot strategies and partition schemes
- **Heap Sort**: Heap types and heapify methods
- **Shell Sort**: Gap sequences (Shell, Knuth, Ciura)
- **Radix Sort**: Base selection and processing direction

## Sound Visualization

The application includes beta sound visualization features:

## Internationalization

The application supports multiple languages:

- **English**: Full interface translation
- **Russian**: Complete localization including all algorithm descriptions and UI elements
- **Language Toggle**: Easy switching via header with emoji indicators
- **Extensible**: Easy to add new languages by adding translation files

### Adding a New Language

To add a new language:

1. Create a new translation file in `src/i18n/` (e.g., `fr.ts`)
2. Add the language code to the `Language` type in `types.ts`
3. Export the translation from `index.ts`
4. Update the language toggle options in `Header.tsx`

## Algorithm Implementation Details

Each algorithm implementation:
- Takes an input array and returns a sequence of steps
- Each step represents a single operation (comparison, swap, etc.)
- Steps are pre-computed, enabling smooth animations and instant pause/resume
- Algorithms are pure functions with no side effects
- Array mutations are done on clones to maintain immutability

## Custom Algorithm Support

Users can write and test their own sorting algorithms:

- JavaScript code editor with syntax highlighting
- Real-time algorithm testing and validation
- Step-by-step visualization of custom algorithms
- Error handling and feedback for invalid code
- Integration with existing visualization system

## Testing

Tests are written using Vitest and React Testing Library. The test suite includes:
- Algorithm correctness tests (ensures all algorithms produce sorted output)
- Step generation validation (valid indices, preserved array length)
- Component rendering tests
- Custom algorithm validation

Run tests with:
```bash
npm test
```

## Browser Support

This application works in all modern browsers that support:
- ES2020 JavaScript features
- CSS Grid and Flexbox
- CSS Custom Properties (for theming)
- React 18 features

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

- Follow the existing code style and patterns
- Add tests for new features
- Update documentation for new algorithms
- Ensure TypeScript type safety
- Test across different screen sizes and browsers
