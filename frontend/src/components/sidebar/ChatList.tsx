import { useChatStore } from '@/store/chat.store'
import ChatListItem from './ChatListItem'

export default function ChatList() {
  const { chats, activeChatId, setActiveChat } = useChatStore()

  if (chats.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-[#8696a0] text-sm p-6 text-center">
        No chats yet.<br />Search for a contact to start a conversation.
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          chat={chat}
          isActive={chat.id === activeChatId}
          onClick={() => setActiveChat(chat.id)}
        />
      ))}
    </div>
  )
}
