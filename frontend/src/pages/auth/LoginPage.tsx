import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { MessageCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi } from '@/api/auth.api'

const schema = z.object({
  identifier: z.string().min(1, 'Phone number or email is required'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async ({ identifier }: FormData) => {
    setLoading(true)
    try {
      await authApi.sendOtp({ identifier })
      navigate('/otp', { state: { identifier } })
    } catch {
      toast.error('Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#111b21] flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <div className="flex flex-col items-center mb-10">
          <div className="bg-[#00a884] p-4 rounded-full mb-4">
            <MessageCircle size={48} className="text-white" />
          </div>
          <h1 className="text-3xl font-semibold text-[#e9edef]">WhatsApp</h1>
          <p className="text-[#8696a0] mt-2 text-sm text-center">
            Enter your phone number or email to get started
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register('identifier')}
              type="text"
              placeholder="+1234567890  or  you@example.com"
              autoFocus
              className="w-full px-4 py-3 bg-[#2a3942] text-[#e9edef] placeholder-[#8696a0] rounded-lg border border-[#374151] focus:outline-none focus:border-[#00a884] transition-colors text-sm"
            />
            {errors.identifier && (
              <p className="text-red-400 text-xs mt-1.5">{errors.identifier.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#00a884] text-white font-semibold rounded-lg hover:bg-[#06cf9c] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>

      </div>
    </div>
  )
}
