import { useContext } from 'react'
import { ThemeContext } from '../App'

function Childc() {
  const { theme, setTheme } = useContext(ThemeContext)

  function handleClick() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className="theme-card">
      <span className="theme-label">Current theme</span>
      <strong>{theme}</strong>
      <button className="theme-button" onClick={handleClick}>
        Change to {theme === 'light' ? 'dark' : 'light'}
      </button>
    </div>
  )
}

export default Childc
