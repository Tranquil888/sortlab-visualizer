import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n'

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

interface AlgorithmCategoryProps {
  category: AlgorithmCategory
  onToggle: () => void
}

export default function AlgorithmCategory({ category, onToggle }: AlgorithmCategoryProps) {
  const { t } = useI18n()
  const getStatusColor = (status: Algorithm['status']) => {
    switch (status) {
      case 'available':
        return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
      case 'coming-soon':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
      case 'planned':
        return 'text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
      default:
        return 'text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
    }
  }

  const getStatusText = (status: Algorithm['status']) => {
    switch (status) {
      case 'available':
        return t.status.available
      case 'coming-soon':
        return t.status.comingSoon
      case 'planned':
        return t.status.planned
      default:
        return t.status.planned
    }
  }

  // Special handling for sorting and searching algorithms - make whole header a link
  const isSortingCategory = category.id === 'sorting'
  const isSearchingCategory = category.id === 'searching'
  const route = category.algorithms[0]?.route

  if ((isSortingCategory || isSearchingCategory) && route) {
    return (
      <Link
        to={route}
        className="block bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-inset"
      >
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {category.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {category.description}
              </p>
            </div>
            <div className="ml-4 flex-shrink-0">
              <svg
                className="w-5 h-5 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
      {/* Category Header */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-inset"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {category.title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {category.description}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <svg
              className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform ${
                category.isExpanded ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {/* Algorithm List */}
      {category.isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="p-4 space-y-3">
            {category.algorithms.map((algorithm) => (
              <div
                key={algorithm.id}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {algorithm.name}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(algorithm.status)}`}>
                      {getStatusText(algorithm.status)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {algorithm.description}
                  </p>
                </div>
                
                <div className="ml-4 flex-shrink-0">
                  {algorithm.status === 'available' && algorithm.route ? (
                    <Link
                      to={algorithm.route}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                    >
                      {t.status.visualize}
                      <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md cursor-not-allowed"
                    >
                      {algorithm.status === 'coming-soon' ? t.status.comingSoon : t.status.planned}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
