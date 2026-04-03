import { Search } from 'lucide-react'

interface Props {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = 'Search or start new chat' }: Props) {
  return (
    <div className="relative mx-3">
      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8696a0]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2 bg-[#2a3942] text-[#e9edef] placeholder-[#8696a0] rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#00a884]"
      />
    </div>
  )
}
