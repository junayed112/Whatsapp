import { cn } from '@/utils/cn'
import { formatChatTime } from '@/utils/formatTime'
import Avatar from '@/components/common/Avatar'
import type { Chat } from '@/types/chat.types'

interface Props {
  chat: Chat
  isActive: boolean
  onClick: () => void
}

export default function ChatListItem({ chat, isActive, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-4 py-3 hover:bg-[#2a3942] transition-colors text-left border-b border-[#2a3942]/40',
        isActive && 'bg-[#2a3942]'
      )}
    >
      <Avatar name={chat.name} avatarUrl={chat.avatarUrl} size="md" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-[#e9edef] font-medium text-sm truncate">{chat.name}</span>
          <span className="text-[#8696a0] text-xs flex-shrink-0 ml-2">
            {chat.lastMessage ? formatChatTime(chat.lastMessage.createdAt) : ''}
          </span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-[#8696a0] text-xs truncate">
            {chat.lastMessage?.content ?? 'No messages yet'}
          </span>
          {chat.unreadCount > 0 && (
            <span className="bg-[#00a884] text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 ml-2 flex-shrink-0">
              {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
