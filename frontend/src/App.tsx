import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import LoginPage from '@/pages/auth/LoginPage'
import OtpPage   from '@/pages/auth/OtpPage'
import ChatPage  from '@/pages/chat/ChatPage'
import ProtectedRoute from '@/pages/ProtectedRoute'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 1000 * 60 * 5 },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp"   element={<OtpPage />}   />
          <Route path="/" element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#2a3942',
            color: '#e9edef',
            border: '1px solid #374151',
            fontSize: '14px',
          },
        }}
      />
    </QueryClientProvider>
  )
}
