import { useEffect, useState } from 'react';
function MessageOverlay() {
  const [messages, setMessages] = useState([])
  const sampleMessages = [
    "Let's go",
    "Keep pushing",
    "You're doing great",
    "1 minute remaining",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = sampleMessages[Math.floor(Math.random() * sampleMessages.length)]
      setMessages(prev => [...prev, randomMsg])

      setTimeout(() => {
        setMessages(prev => prev.slice(1))
      }, 4000)
    }, 5000)

    return () => clearInterval(interval)
  }, []);

  return (
    <div className="absolute top-4 right-4 space-y-2 z-50">
      {messages.map((msg, index) => (
        <div key={index} className="bg-black/70 text-white px-4 py-2 rounded shadow w-[80px] lg:w-fit">
          {msg}
        </div>
      ))}
    </div>
  )
}
export default MessageOverlay