import { Router } from './router'
import { I18nProvider } from './components/I18nProvider'

function App() {
  return (
    <I18nProvider>
      <Router />
    </I18nProvider>
  )
}

export default App

