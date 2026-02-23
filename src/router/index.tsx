import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HubPage from '../pages/HubPage.tsx'
import SortingPage from '../pages/SortingPage.tsx'
import SearchingPage from '../pages/SearchingPage.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HubPage />,
  },
  {
    path: '/sorting',
    element: <SortingPage />,
  },
  {
    path: '/searching',
    element: <SearchingPage />,
  },
])

export function Router() {
  return <RouterProvider router={router} />
}
