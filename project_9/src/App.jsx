import './App.css'
import { createContext, useState } from 'react'
import Childa from './components/childa'

const UserContext = createContext()
const ThemeContext = createContext()

function App() {
  const [theme, setTheme] = useState('light')

  return (
    <main className={`app-shell ${theme}`}>
      <section className="context-demo">
        <h1>React Context Demo</h1>
        <p className="demo-description">
          The theme value is passed through context to the nested child.
        </p>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <Childa />
        </ThemeContext.Provider>
      </section>
    </main>
  )
}

export default App
export { UserContext, ThemeContext }
