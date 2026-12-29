import { useEffect, useState } from 'react'
import './App.css'
import { ThemeProvider } from './Context/theme'
import Themebutton from './components/Themebutton'

function App() {
  const [themeMode, setThemeMode] = useState('light')

  const lightTheme = () => {
    setThemeMode('light')
  }

  const darkTheme = () => {
    setThemeMode('dark')
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', themeMode === 'dark')
    document.documentElement.classList.toggle('light', themeMode === 'light')
  }, [themeMode])

  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      <Themebutton />
      </ThemeProvider>
  )
}

export default App
