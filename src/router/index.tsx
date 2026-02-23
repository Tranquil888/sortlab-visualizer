import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HubPage from '../pages/HubPage.tsx'
import SortingPage from '../pages/SortingPage.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HubPage />,
  },
  {
    path: '/sorting',
    element: <SortingPage />,
  },
])

export function Router() {
  return <RouterProvider router={router} />
}
