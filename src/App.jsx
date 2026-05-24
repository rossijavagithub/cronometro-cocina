import { useState } from "react"
import Cronometro from "./components/Cronometro"

function App() {
  const [darkMode, setDarkMode] = useState(false)

  function changeMode() {
    setDarkMode(!darkMode)
  }

  return (
    <main className={darkMode ? "app dark" : "app light"}>
      <button className="mode-btn" onClick={changeMode}>
        <div className={darkMode ? "circle dark-circle" : "circle"}>
          {darkMode ? "🌙" : "☀️"}
        </div>
      </button>

      <Cronometro />
    </main>
  )
}

export default App