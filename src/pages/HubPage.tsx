import { useState, useEffect } from 'react'
import Header from '../components/Header'
import AlgorithmCategory from '../components/Hub/AlgorithmCategory'

interface Algorithm {
  id: string
  name: string
  description: string
  status: 'available' | 'coming-soon' | 'planned'
  route?: string
}

interface AlgorithmCategory {
  id: string
  title: string
  description: string
  algorithms: Algorithm[]
  isExpanded?: boolean
}

const algorithmCategories: AlgorithmCategory[] = [
  {
    id: 'sorting',
    title: 'Sorting Algorithms',
    description: 'Visualize different sorting algorithms and their performance characteristics',
    algorithms: [
      {
        id: 'bubble-sort',
        name: 'Bubble Sort',
        description: 'Simple comparison-based sorting algorithm',
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'selection-sort',
        name: 'Selection Sort',
        description: 'In-place comparison sorting algorithm',
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'insertion-sort',
        name: 'Insertion Sort',
        description: 'Builds final sorted array one item at a time',
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'merge-sort',
        name: 'Merge Sort',
        description: 'Divide and conquer sorting algorithm',
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'quick-sort',
        name: 'Quick Sort',
        description: 'Efficient divide and conquer sorting algorithm',
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'heap-sort',
        name: 'Heap Sort',
        description: 'Comparison-based sorting using binary heap',
        status: 'available',
        route: '/sorting'
      }
    ]
  },
  {
    id: 'searching',
    title: 'Searching Algorithms',
    description: 'Explore different search techniques and their efficiency',
    algorithms: [
      {
        id: 'linear-search',
        name: 'Linear Search',
        description: 'Sequential search through a collection',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'binary-search',
        name: 'Binary Search',
        description: 'Efficient search in sorted arrays',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'jump-search',
        name: 'Jump Search',
        description: 'Block-based search algorithm',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'interpolation-search',
        name: 'Interpolation Search',
        description: 'Improved binary search for uniformly distributed data',
        status: 'available',
        route: '/searching'
      }
    ]
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    description: 'Fundamental data structures and their operations',
    algorithms: [
      {
        id: 'array',
        name: 'Array',
        description: 'Static and dynamic array operations',
        status: 'planned'
      },
      {
        id: 'linked-list',
        name: 'Linked List',
        description: 'Singly, doubly, and circular linked lists',
        status: 'planned'
      },
      {
        id: 'stack',
        name: 'Stack',
        description: 'LIFO data structure operations',
        status: 'planned'
      },
      {
        id: 'queue',
        name: 'Queue',
        description: 'FIFO data structure operations',
        status: 'planned'
      },
      {
        id: 'hash-table',
        name: 'Hash Table',
        description: 'Key-value pair storage with collision handling',
        status: 'planned'
      }
    ]
  },
  {
    id: 'trees',
    title: 'Tree Structures',
    description: 'Hierarchical data structures and tree algorithms',
    algorithms: [
      {
        id: 'binary-tree',
        name: 'Binary Tree',
        description: 'Basic binary tree structure and traversals',
        status: 'planned'
      },
      {
        id: 'bst',
        name: 'Binary Search Tree',
        description: 'Ordered binary tree with search operations',
        status: 'planned'
      },
      {
        id: 'avl-tree',
        name: 'AVL Tree',
        description: 'Self-balancing binary search tree',
        status: 'planned'
      },
      {
        id: 'red-black-tree',
        name: 'Red-Black Tree',
        description: 'Balanced binary search tree with color properties',
        status: 'planned'
      },
      {
        id: 'heap',
        name: 'Heap',
        description: 'Priority queue implementation using binary heap',
        status: 'planned'
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graph Algorithms',
    description: 'Graph traversal and pathfinding algorithms',
    algorithms: [
      {
        id: 'bfs',
        name: 'Breadth-First Search',
        description: 'Level-by-level graph traversal',
        status: 'planned'
      },
      {
        id: 'dfs',
        name: 'Depth-First Search',
        description: 'Deep graph traversal algorithm',
        status: 'planned'
      },
      {
        id: 'dijkstra',
        name: 'Dijkstra\'s Algorithm',
        description: 'Shortest path algorithm for weighted graphs',
        status: 'planned'
      },
      {
        id: 'kruskal',
        name: 'Kruskal\'s Algorithm',
        description: 'Minimum spanning tree algorithm',
        status: 'planned'
      },
      {
        id: 'prim',
        name: 'Prim\'s Algorithm',
        description: 'Minimum spanning tree algorithm',
        status: 'planned'
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    description: 'Optimization problems solved using dynamic programming',
    algorithms: [
      {
        id: 'fibonacci',
        name: 'Fibonacci Sequence',
        description: 'Computing Fibonacci numbers efficiently',
        status: 'planned'
      },
      {
        id: 'knapsack',
        name: 'Knapsack Problem',
        description: '0/1 and fractional knapsack problems',
        status: 'planned'
      },
      {
        id: 'lcs',
        name: 'Longest Common Subsequence',
        description: 'Finding longest common subsequence between strings',
        status: 'planned'
      },
      {
        id: 'coin-change',
        name: 'Coin Change Problem',
        description: 'Minimum number of coins for a given amount',
        status: 'planned'
      }
    ]
  }
]

export default function HubPage() {
  const [categories, setCategories] = useState(algorithmCategories)
  const [isDark, setIsDark] = useState(() => {
    // Check if dark mode is preferred
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const handleThemeToggle = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  const toggleCategory = (categoryId: string) => {
    setCategories(prev => 
      prev.map(category => 
        category.id === categoryId 
          ? { ...category, isExpanded: !category.isExpanded }
          : category
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header isDark={isDark} onThemeToggle={handleThemeToggle} />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            AlgoSmith
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Interactive visualizations of algorithms and data structures to help you understand computer science concepts
          </p>
        </div>

        {/* Algorithm Categories */}
        <div className="space-y-6">
          {categories.map((category) => (
            <AlgorithmCategory
              key={category.id}
              category={category}
              onToggle={() => toggleCategory(category.id)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-xs mt-2">
            Explore algorithms through interactive visualizations
          </p>
        </div>
      </div>
    </div>
  )
}
