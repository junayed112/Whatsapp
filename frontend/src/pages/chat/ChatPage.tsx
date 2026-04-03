import Sidebar from '@/components/sidebar/Sidebar'
import ChatWindow from '@/components/chat/ChatWindow'
import { useSocket } from '@/hooks/useSocket'

export default function ChatPage() {
  useSocket() // connects Socket.IO and registers all real-time listeners

  return (
    <div className="h-screen flex bg-[#111b21] overflow-hidden">
      <Sidebar />
      <ChatWindow />
    </div>
  )
}
