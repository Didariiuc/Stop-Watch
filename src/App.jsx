import { useEffect, useState } from "react"

function App() {
  const [running, setrunning] = useState(false);
  const [Time, setTime] = useState(0);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);

    }
    else if (!running) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running])


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-8 tracking-wide text-teal-400">
        Stopwatch
      </h1>

      {/* Time Display */}
      <div className="text-6xl font-mono bg-gray-800 px-10 py-6 rounded-xl shadow-xl border border-gray-700">
        <span>
          {("0" + Math.floor((Time / 60000) % 60)).slice(-2)}:
        </span>
        <span>
          {("0" + Math.floor((Time / 1000) % 60)).slice(-2)}:
        </span>
        <span className="text-teal-300">
          {("0" + ((Time / 10) % 100)).slice(-2)}
        </span>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        {running ? (
          <button
            onClick={() => setrunning(false)}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition"
          >
            Stop
          </button>
        ) : (
          <button
            onClick={() => setrunning(true)}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition"
          >
            Start
          </button>
        )}

        <button
          onClick={() => setTime(0)}
          className="px-6 py-2 bg-gray-500 hover:bg-gray-600 rounded-lg font-semibold transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App
