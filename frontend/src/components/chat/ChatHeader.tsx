import { MoreVertical, Phone, Video } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import { usePresence } from '@/hooks/usePresence'
import { formatLastSeen } from '@/utils/formatTime'
import type { Chat } from '@/types/chat.types'

interface Props { chat: Chat }

export default function ChatHeader({ chat }: Props) {
  const participantId = chat.participantIds?.[0]
  const { isOnline, lastSeen } = usePresence(participantId)

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#202c33] border-b border-[#2a3942]">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Avatar name={chat.name} avatarUrl={chat.avatarUrl} size="md" />
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#00a884] rounded-full border-2 border-[#202c33]" />
          )}
        </div>
        <div>
          <p className="text-[#e9edef] font-medium text-sm">{chat.name}</p>
          <p className="text-[#8696a0] text-xs">
            {isOnline ? 'online' : lastSeen ? formatLastSeen(lastSeen) : ''}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 text-[#aebac1]">
        <button className="hover:text-white transition-colors p-1"><Video   size={20} /></button>
        <button className="hover:text-white transition-colors p-1"><Phone   size={20} /></button>
        <button className="hover:text-white transition-colors p-1"><MoreVertical size={20} /></button>
      </div>
    </div>
  )
}
