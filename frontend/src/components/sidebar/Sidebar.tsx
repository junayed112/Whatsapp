import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MoreVertical, Edit2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SearchBar from './SearchBar'
import ChatList from './ChatList'
import Avatar from '@/components/common/Avatar'
import { useChatStore } from '@/store/chat.store'
import { useAuthStore } from '@/store/auth.store'
import { chatApi } from '@/api/chat.api'
import { userApi } from '@/api/user.api'
import type { User } from '@/types/user.types'

export default function Sidebar() {
  const { user } = useAuthStore()
  const { setChats, setActiveChat, chats } = useChatStore()
  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState<User[]>([])

  const { data } = useQuery({
    queryKey: ['chats'],
    queryFn: () => chatApi.getChats().then((r) => r.data),
  })

  useEffect(() => { if (data) setChats(data) }, [data])

  // Debounced user search
  useEffect(() => {
    if (!search.trim()) { setSearchResults([]); return }
    const timer = setTimeout(async () => {
      try {
        const { data: users } = await userApi.searchUsers(search)
        setSearchResults(users)
      } catch {
        setSearchResults([])
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [search])

  const openChat = async (userId: string) => {
    try {
      const { data: chat } = await chatApi.getOrCreateDirect(userId)
      if (!chats.find((c) => c.id === chat.id)) setChats([chat, ...chats])
      setActiveChat(chat.id)
      setSearch('')
      setSearchResults([])
    } catch {
      toast.error('Could not open chat')
    }
  }

  return (
    <div className="w-[350px] flex-shrink-0 flex flex-col bg-[#111b21] border-r border-[#2a3942] h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#202c33]">
        <Avatar name={user?.name ?? 'U'} avatarUrl={user?.avatarUrl} size="sm" />
        <div className="flex items-center gap-4 text-[#aebac1]">
          <button className="hover:text-white transition-colors"><Edit2 size={18} /></button>
          <button className="hover:text-white transition-colors"><MoreVertical size={18} /></button>
        </div>
      </div>

      {/* Search bar */}
      <div className="py-2 bg-[#111b21]">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Contact search results */}
      {searchResults.length > 0 && (
        <div className="border-b border-[#2a3942]">
          <p className="text-[#8696a0] text-xs px-4 py-2 uppercase tracking-widest">Contacts</p>
          {searchResults.map((u) => (
            <button
              key={u.id}
              onClick={() => openChat(u.id)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#2a3942] transition-colors"
            >
              <Avatar name={u.name} avatarUrl={u.avatarUrl} size="md" />
              <div className="text-left">
                <p className="text-[#e9edef] text-sm font-medium">{u.name}</p>
                <p className="text-[#8696a0] text-xs">{u.phone ?? u.email}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Chat list */}
      <ChatList />
    </div>
  )
}
