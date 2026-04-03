import { Check, CheckCheck } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatMessageTime } from '@/utils/formatTime'
import type { Message } from '@/types/message.types'

interface Props {
  message: Message
  isMine: boolean
}

function Ticks({ status, isMine }: { status: Message['status']; isMine: boolean }) {
  if (!isMine) return null
  if (status === 'SENT')      return <Check     size={14} className="text-[#8696a0]" />
  if (status === 'DELIVERED') return <CheckCheck size={14} className="text-[#8696a0]" />
  return                              <CheckCheck size={14} className="text-[#53bdeb]" />
}

export default function MessageBubble({ message, isMine }: Props) {
  return (
    <div className={cn('flex mb-1', isMine ? 'justify-end' : 'justify-start')}>
      <div className={cn(
        'max-w-[65%] px-3 py-2 rounded-lg shadow-sm',
        isMine ? 'bg-[#005c4b] rounded-tr-none' : 'bg-[#202c33] rounded-tl-none'
      )}>
        <p className="text-[#e9edef] text-sm leading-relaxed break-words whitespace-pre-wrap">
          {message.content}
        </p>
        <div className="flex items-center justify-end gap-1 mt-1">
          <span className="text-[#8696a0] text-[10px]">
            {formatMessageTime(message.createdAt)}
          </span>
          <Ticks status={message.status} isMine={isMine} />
        </div>
      </div>
    </div>
  )
}
