import { format, isToday, isYesterday, parseISO, differenceInMinutes } from 'date-fns'

export function formatMessageTime(dateStr: string): string {
  return format(parseISO(dateStr), 'HH:mm')
}

export function formatChatTime(dateStr: string): string {
  const date = parseISO(dateStr)
  if (isToday(date))     return format(date, 'HH:mm')
  if (isYesterday(date)) return 'Yesterday'
  return format(date, 'dd/MM/yyyy')
}

export function formatLastSeen(dateStr: string): string {
  const date = parseISO(dateStr)
  const mins = differenceInMinutes(new Date(), date)
  if (mins < 1)          return 'last seen just now'
  if (isToday(date))     return `last seen today at ${format(date, 'HH:mm')}`
  if (isYesterday(date)) return `last seen yesterday at ${format(date, 'HH:mm')}`
  return `last seen ${format(date, 'dd/MM/yyyy')}`
}
