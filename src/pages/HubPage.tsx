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
    title: 'Алгоритмы Поиска',
    description: 'Исследуйте различные методы поиска и их эффективность',
    algorithms: [
      {
        id: 'linear-search',
        name: 'Линейный Поиск',
        description: 'Последовательный поиск по коллекции',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'binary-search',
        name: 'Бинарный Поиск',
        description: 'Эффективный поиск в отсортированных массивах',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'jump-search',
        name: 'Поиск Перескакиванием',
        description: 'Блочный алгоритм поиска',
        status: 'available',
        route: '/searching'
      },
      {
        id: 'interpolation-search',
        name: 'Интерполяционный Поиск',
        description: 'Улучшенный бинарный поиск для равномерно распределенных данных',
        status: 'available',
        route: '/searching'
      }
    ]
  },
  {
    id: 'data-structures',
    title: 'Структуры Данных',
    description: 'Фундаментальные структуры данных и их операции',
    algorithms: [
      {
        id: 'array',
        name: 'Массив',
        description: 'Операции со статическими и динамическими массивами',
        status: 'planned'
      },
      {
        id: 'linked-list',
        name: 'Связный Список',
        description: 'Динамическая структура данных с узлами',
        status: 'planned'
      },
      {
        id: 'stack',
        name: 'Стек',
        description: 'LIFO структура данных',
        status: 'planned'
      },
      {
        id: 'queue',
        name: 'Очередь',
        description: 'FIFO структура данных',
        status: 'planned'
      },
      {
        id: 'hash-table',
        name: 'Хэш-Таблица',
        description: 'Хранилище пар ключ-значение с обработкой коллизий',
        status: 'planned'
      }
    ]
  },
  {
    id: 'trees',
    title: 'Древовидные Структуры',
    description: 'Иерархические структуры данных и алгоритмы деревьев',
    algorithms: [
      {
        id: 'binary-tree',
        name: 'Двоичное Дерево',
        description: 'Базовая структура двоичного дерева и обходы',
        status: 'planned'
      },
      {
        id: 'bst',
        name: 'Двоичное Дерево Поиска',
        description: 'Упорядоченное двоичное дерево с операциями поиска',
        status: 'planned'
      },
      {
        id: 'avl-tree',
        name: 'AVL-Дерево',
        description: 'Самобалансирующееся двоичное дерево поиска',
        status: 'planned'
      },
      {
        id: 'red-black-tree',
        name: 'Красно-Чёрное Дерево',
        description: 'Сбалансированное двоичное дерево поиска с цветовыми свойствами',
        status: 'planned'
      },
      {
        id: 'heap',
        name: 'Куча',
        description: 'Реализация очереди с приоритетом с использованием двоичной кучи',
        status: 'planned'
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Графовые Алгоритмы',
    description: 'Обход графов и алгоритмы поиска путей',
    algorithms: [
      {
        id: 'bfs',
        name: 'Поиск в Ширину',
        description: 'Обход графа по уровням',
        status: 'planned'
      },
      {
        id: 'dfs',
        name: 'Поиск в Глубину',
        description: 'Рекурсивный обход графа',
        status: 'planned'
      },
      {
        id: 'dijkstra',
        name: 'Алгоритм Дейкстры',
        description: 'Алгоритм поиска кратчайшего пути для взвешенных графов',
        status: 'planned'
      },
      {
        id: 'kruskal',
        name: 'Алгоритм Краскала',
        description: 'Алгоритм построения минимального остовного дерева',
        status: 'planned'
      },
      {
        id: 'prim',
        name: 'Алгоритм Прима',
        description: 'Алгоритм построения минимального остовного дерева',
        status: 'planned'
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Динамическое Программирование',
    description: 'Задачи оптимизации, решаемые с помощью динамического программирования',
    algorithms: [
      {
        id: 'fibonacci',
        name: 'Последовательность Фибоначчи',
        description: 'Эффективное вычисление чисел Фибоначчи',
        status: 'planned'
      },
      {
        id: 'knapsack',
        name: 'Задача о Рюкзаке',
        description: 'Оптимизация загрузки рюкзака с ограниченным весом',
        status: 'planned'
      },
      {
        id: 'lcs',
        name: 'Наибольшая Общая Подпоследовательность',
        description: 'Поиск самой длинной общей подпоследовательности',
        status: 'planned'
      },
      {
        id: 'coin-change',
        name: 'Задача о Размене Монет',
        description: 'Минимальное количество монет для данной суммы',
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
