import { useEffect, useState } from 'react';
function Timer() {
  const [time, setTime] = useState(0); 
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
  }

  const pad = (num) => num.toString().padStart(2, '0');
  return (
    <div className="text-xl font-bold text-center text-white bg-black mt-3 py-2 px-5 rounded w-3/6 m-auto">
      {formatTime(time)}
    </div>
  )
}

export default Timer;
