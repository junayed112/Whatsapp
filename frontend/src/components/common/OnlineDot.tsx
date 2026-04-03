import { cn } from '@/utils/cn'

interface Props { online: boolean; className?: string }

export default function OnlineDot({ online, className }: Props) {
  if (!online) return null
  return <span className={cn('w-3 h-3 bg-[#00a884] rounded-full border-2 border-[#202c33]', className)} />
}
