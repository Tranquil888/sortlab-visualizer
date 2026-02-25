import { useState, useEffect } from 'react'
import Header from '../components/Header'
import AlgorithmCategory from '../components/Hub/AlgorithmCategory'
import { useI18n } from '../i18n'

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

const getAlgorithmCategories = (t: any): AlgorithmCategory[] => [
  {
    id: 'sorting',
    title: t.categories.sorting.title,
    description: t.categories.sorting.description,
    algorithms: [
      {
        id: 'bubble-sort',
        name: t.algorithms.bubble.name,
        description: t.algorithms.bubble.description,
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'selection-sort',
        name: t.algorithms.selection.name,
        description: t.algorithms.selection.description,
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'insertion-sort',
        name: t.algorithms.insertion.name,
        description: t.algorithms.insertion.description,
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'merge-sort',
        name: t.algorithms.merge.name,
        description: t.algorithms.merge.description,
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'quick-sort',
        name: t.algorithms.quick.name,
        description: t.algorithms.quick.description,
        status: 'available',
        route: '/sorting'
      },
      {
        id: 'heap-sort',
        name: t.algorithms.heap.name,
        description: t.algorithms.heap.description,
        status: 'available',
        route: '/sorting'
      }
    ]
  },
  {
    id: 'searching',
    title: t.categories.searching.title,
    description: t.categories.searching.description,
    algorithms: [
      {
        id: 'linear-search',
        name: 'Linear Search',
        description: 'Sequential search through collection',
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
        description: 'Block search algorithm',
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
    title: t.categories.dataStructures.title,
    description: t.categories.dataStructures.description,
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
        description: 'Dynamic data structure with nodes',
        status: 'planned'
      },
      {
        id: 'stack',
        name: 'Stack',
        description: 'LIFO data structure',
        status: 'planned'
      },
      {
        id: 'queue',
        name: 'Queue',
        description: 'FIFO data structure',
        status: 'planned'
      },
      {
        id: 'hash-table',
        name: 'Hash Table',
        description: 'Key-value storage with collision handling',
        status: 'planned'
      }
    ]
  },
  {
    id: 'trees',
    title: t.categories.trees.title,
    description: t.categories.trees.description,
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
    title: t.categories.graphs.title,
    description: t.categories.graphs.description,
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
        description: 'Recursive graph traversal',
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
    title: t.categories.dynamicProgramming.title,
    description: t.categories.dynamicProgramming.description,
    algorithms: [
      {
        id: 'fibonacci',
        name: 'Fibonacci Sequence',
        description: 'Efficient computation of Fibonacci numbers',
        status: 'planned'
      },
      {
        id: 'knapsack',
        name: 'Knapsack Problem',
        description: 'Optimization of knapsack loading with weight constraint',
        status: 'planned'
      },
      {
        id: 'lcs',
        name: 'Longest Common Subsequence',
        description: 'Finding the longest common subsequence',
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
  const { t } = useI18n()
  const [categories, setCategories] = useState(() => getAlgorithmCategories(t))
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

  useEffect(() => {
    setCategories(getAlgorithmCategories(t))
  }, [t])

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
            {t.hub.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {t.hub.subtitle}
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
            {t.hub.footer.builtWith}
          </p>
          <p className="text-xs mt-2">
            {t.hub.footer.exploreAlgorithms}
          </p>
        </div>
      </div>
    </div>
  )
}
