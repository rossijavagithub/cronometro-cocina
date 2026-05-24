import { useEffect, useState } from "react"

function Cronometro() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [isRunning])

  function startTimer() {
    setIsRunning(true)
  }

  function pauseTimer() {
    setIsRunning(false)
  }

  function resetTimer() {
    setSeconds(0)
    setIsRunning(false)
  }

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return (
    <section className="cronometro-card">
      <h1>Cronómetro</h1>

      <p className="subtitle">Mide tu tiempo de forma simple y bonita</p>

      <div className="timer-screen">
        <span>{minutes}</span>
        <small>min</small>
        <span>:</span>
        <span>{remainingSeconds}</span>
        <small>seg</small>
      </div>

      <div className="buttons">
        <button className="start-btn" onClick={startTimer}>
          Iniciar
        </button>

        <button className="pause-btn" onClick={pauseTimer}>
          Pausar
        </button>

        <button className="reset-btn" onClick={resetTimer}>
          Reiniciar
        </button>
      </div>
    </section>
  )
}

export default Cronometro