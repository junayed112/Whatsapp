import { cn } from '@/utils/cn'

interface AvatarProps {
  name: string
  avatarUrl?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' }

const COLORS = [
  'bg-purple-700', 'bg-pink-700', 'bg-blue-700',
  'bg-green-700',  'bg-orange-700', 'bg-yellow-700',
]

function colorFor(name: string) {
  return COLORS[(name.charCodeAt(0) || 0) % COLORS.length]
}

export default function Avatar({ name, avatarUrl, size = 'md', className }: AvatarProps) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={cn('rounded-full object-cover flex-shrink-0', sizes[size], className)}
      />
    )
  }
  return (
    <div className={cn(
      'rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0',
      sizes[size], colorFor(name), className
    )}>
      {name.charAt(0).toUpperCase()}
    </div>
  )
}
