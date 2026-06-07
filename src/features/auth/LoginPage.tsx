import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { loginSchema, type LoginForm } from '@/schemas'
import { useAuth } from '@/context/AuthContext'
import { getErrorMessage } from '@/utils/helpers'
import { Logo } from '@/components/Logo'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { LoginIllustration } from './LoginIllustration'

export function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { userId: '', password: '' },
  })

  if (isAuthenticated) return <Navigate to="/tests/new" replace />

  const onSubmit = async (values: LoginForm) => {
    setApiError(null)
    try {
      await login(values.userId, values.password)
      toast.success('Welcome back!')
      navigate('/tests/new', { replace: true })
    } catch (err) {
      setApiError(getErrorMessage(err, 'Invalid credentials. Please try again.'))
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left illustration panel */}
      <div className="hidden w-1/2 items-center justify-center border-r border-line bg-white lg:flex">
        <LoginIllustration />
      </div>

      {/* Right form panel */}
      <div className="flex w-full items-center justify-center px-6 lg:w-1/2">
        <div className="w-full max-w-sm">
          <Logo className="mb-8" height={40} />
          <h1 className="text-2xl font-bold text-ink">Login</h1>
          <p className="mt-1 text-sm text-muted">Use your company provided Login credentials</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-5">
            <Input
              label="User ID"
              placeholder="Enter User ID"
              autoComplete="username"
              error={errors.userId?.message}
              {...register('userId')}
            />
            <div>
              <Input
                label="Password"
                type="password"
                placeholder="Enter Password"
                autoComplete="current-password"
                error={errors.password?.message}
                {...register('password')}
              />
              <button
                type="button"
                className="mt-2 text-sm font-medium text-brand hover:underline"
                onClick={() => toast('Please contact your administrator.')}
              >
                Forgot password?
              </button>
            </div>

            {apiError && (
              <div className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                {apiError}
              </div>
            )}

            <Button type="submit" className="w-full" loading={isSubmitting}>
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
