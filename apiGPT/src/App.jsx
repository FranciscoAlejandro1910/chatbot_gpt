import { useState } from 'react'
import { GetResponse } from './openai'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: '¡Hola! SOY TU ASISTENTE DEL SUEÑO, EN QUE TE AYUDO' }
  ])
  const [input, setInput] = useState('')

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    // Agrega el mensaje del usuario
    const newMessages = [...messages, { from: 'user', text: input }]
    setMessages(newMessages)
    setInput('')

    // Llama a la API y agrega la respuesta del bot
    try {
      const botResponse = await GetResponse(input)
      setMessages([...newMessages, { from: 'bot', text: botResponse }])
    } catch (error) {
      setMessages([...newMessages, { from: 'bot', text: 'Error: ' + error.message }])
    }
  }

  return (
    <div className="chat-container">
      <h1>ChatGPT Demo</h1>
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-message ${msg.from === 'user' ? 'user' : 'bot'}`}
          >
            <span>{msg.text}</span>
          </div>
        ))}
      </div>
      <form className="chat-input-row" onSubmit={handleSend}>
        <input
          type="text"
          className="chat-input"
          placeholder="Escribe tu mensaje..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className="chat-send-btn">Enviar</button>
      </form>
    </div>
  )
}

export default App
