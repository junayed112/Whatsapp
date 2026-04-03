import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi } from '@/api/auth.api'
import { userApi } from '@/api/user.api'
import { useAuthStore } from '@/store/auth.store'

export default function OtpPage() {
  const navigate   = useNavigate()
  const location   = useLocation()
  const identifier = location.state?.identifier as string | undefined

  const { login, setUser } = useAuthStore()
  const [otp, setOtp]       = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (!identifier) { navigate('/login'); return }
    inputs.current[0]?.focus()
  }, [identifier])

  const verify = async (code: string) => {
    setLoading(true)
    try {
      const { data: auth } = await authApi.verifyOtp({ identifier: identifier!, otp: code })
      login(auth)
      const { data: user } = await userApi.getMe()
      setUser(user)
      navigate('/')
    } catch {
      toast.error('Invalid or expired OTP')
      setOtp(['', '', '', '', '', ''])
      inputs.current[0]?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    const next = [...otp]
    next[index] = value.slice(-1)
    setOtp(next)
    if (value && index < 5) inputs.current[index + 1]?.focus()
    if (next.every((d) => d !== '')) verify(next.join(''))
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputs.current[index - 1]?.focus()
  }

  const resend = async () => {
    try {
      await authApi.sendOtp({ identifier: identifier! })
      toast.success('OTP resent!')
      setOtp(['', '', '', '', '', ''])
      inputs.current[0]?.focus()
    } catch {
      toast.error('Failed to resend OTP')
    }
  }

  return (
    <div className="min-h-screen bg-[#111b21] flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 text-[#8696a0] hover:text-[#e9edef] mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>

        <div className="flex flex-col items-center mb-10">
          <div className="bg-[#00a884] p-4 rounded-full mb-4">
            <MessageCircle size={48} className="text-white" />
          </div>
          <h1 className="text-2xl font-semibold text-[#e9edef]">Enter OTP</h1>
          <p className="text-[#8696a0] mt-2 text-sm text-center">
            6-digit code sent to<br />
            <span className="text-[#e9edef] font-medium">{identifier}</span>
          </p>
        </div>

        {/* 6-box OTP input */}
        <div className="flex gap-3 justify-center mb-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              disabled={loading}
              className="w-12 h-14 text-center text-xl font-bold bg-[#2a3942] text-[#e9edef] rounded-lg border border-[#374151] focus:outline-none focus:border-[#00a884] transition-colors disabled:opacity-50 caret-transparent"
            />
          ))}
        </div>

        {loading && (
          <p className="text-center text-[#8696a0] text-sm mb-4">Verifying...</p>
        )}

        <button
          onClick={resend}
          className="w-full text-sm text-[#00a884] hover:text-[#06cf9c] text-center transition-colors"
        >
          Resend OTP
        </button>

      </div>
    </div>
  )
}
