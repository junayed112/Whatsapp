import { useState, useRef, type KeyboardEvent } from 'react'
import { Send, Paperclip, Smile } from 'lucide-react'
import { getSocket } from '@/socket/socket.instance'
import { SOCKET_EVENTS } from '@/socket/socket.events'

interface Props {
  chatId: string
  onTyping: () => void
}

export default function MessageInput({ chatId, onTyping }: Props) {
  const [text, setText] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const send = () => {
    const content = text.trim()
    if (!content) return
    getSocket().emit(SOCKET_EVENTS.SEND_MESSAGE, { chatId, content, type: 'TEXT' })
    setText('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const handleInput = () => {
    onTyping()
    const el = textareaRef.current
    if (el) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 120)}px` }
  }

  return (
    <div className="flex items-end gap-2 px-4 py-3 bg-[#202c33]">
      <button className="text-[#aebac1] hover:text-white p-2 transition-colors flex-shrink-0">
        <Smile size={22} />
      </button>
      <button className="text-[#aebac1] hover:text-white p-2 transition-colors flex-shrink-0">
        <Paperclip size={22} />
      </button>

      <div className="flex-1 bg-[#2a3942] rounded-lg px-4 py-2.5">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Type a message"
          rows={1}
          className="w-full bg-transparent text-[#e9edef] placeholder-[#8696a0] text-sm resize-none focus:outline-none leading-5"
          style={{ maxHeight: '120px' }}
        />
      </div>

      <button
        onClick={send}
        disabled={!text.trim()}
        className="bg-[#00a884] text-white p-2.5 rounded-full hover:bg-[#06cf9c] transition-colors flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Send size={18} />
      </button>
    </div>
  )
}
