import ChatHeader from './ChatHeader'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import EmptyState from '@/components/common/EmptyState'
import { useChatStore } from '@/store/chat.store'
import { useMessages } from '@/hooks/useMessages'
import { useTyping } from '@/hooks/useTyping'

export default function ChatWindow() {
  const { activeChatId, chats } = useChatStore()
  const activeChat = chats.find((c) => c.id === activeChatId)

  const { messages, isLoading } = useMessages(activeChatId)
  const { typingUsers, onTyping } = useTyping(activeChatId)

  if (!activeChatId || !activeChat) return <EmptyState />

  return (
    <div className="flex-1 flex flex-col h-full">
      <ChatHeader chat={activeChat} />
      <MessageList messages={messages} typingUsers={typingUsers} isLoading={isLoading} />
      <MessageInput chatId={activeChatId} onTyping={onTyping} />
    </div>
  )
}
