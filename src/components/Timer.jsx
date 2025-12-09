import React, { useState, useEffect } from "react";

const Timer = () => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [selectTiming, setSelectTiming] = useState(5);

  useEffect(() => {
    if (!isRunning) return
    if (timeLeft === 0) {
      setIsRunning(false);
      return
    }
    const time = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(time)
  }, [isRunning])

  const startTimer =()=>{
    setIsRunning(true)
    setTimeLeft(selectTiming * 60)
  }

  const pauseTimer = () => setIsRunning(false);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(selectTiming * 60);
  };

  return (
    <div className="flex flex-col items-center gap-3 p-5">
      <h2 className="text-xl font-semibold">⏱️ Simple Timer</h2>
      <div className="text-3xl font-bold">
        {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
      </div>

      <div className="flex gap-3">
        {
          !isRunning ? (
            <button onClick={startTimer} className="bg-green-500 text-white px-3 py-1 rounded">
              Start
            </button>
          )
            :
            (
              <div className="flex gap-4">
                <button onClick={pauseTimer} className="bg-yellow-500 text-white px-3 py-1 rounded">
                  Pause
                </button>
                <button onClick={resetTimer} className="bg-red-500 text-white px-3 py-1 rounded">
                  Reset
                </button>
              </div>
            )
        }
      </div>

      <div>
        <select
          value={selectTiming}
          onChange={(e) => setSelectTiming(Number(e.target.value))}
        >
          <option value={5}>5-Min</option>
          <option value={10}>10-Min</option>
        </select>
      </div>
    </div>
  );
};

export default Timer;
