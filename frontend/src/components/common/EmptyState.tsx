import { MessageCircle } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="flex-1 hidden md:flex flex-col items-center justify-center bg-[#222e35]">
      <div className="bg-[#2a3942] p-8 rounded-full mb-6 opacity-30">
        <MessageCircle size={64} className="text-[#00a884]" />
      </div>
      <h2 className="text-2xl font-light text-[#e9edef] mb-2 opacity-60">WhatsApp Web</h2>
      <p className="text-[#8696a0] text-sm text-center max-w-xs opacity-60">
        Select a chat or search for a contact to start messaging
      </p>
    </div>
  )
}
