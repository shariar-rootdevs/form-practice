'use client'
import { forgotPasswordSchema } from '@/schemas/forgotPasswordSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'
export default function ForgotPasswordForm() {
  type forgotPasswordFormType = z.infer<typeof forgotPasswordSchema>

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<forgotPasswordFormType>({ resolver: zodResolver(forgotPasswordSchema) })

  function onSubmit(data: forgotPasswordFormType) {
    console.log('Submitting data ...', data)
  }

  const myEmail = watch('email')
  console.log('Email Value from watch method', myEmail)

  useEffect(() => {
    if (!myEmail || !myEmail.includes('@')) return

    // debouncing
    const handler = setTimeout(() => {
      const fetchEmail = async () => {
        try {
          const response = await fetch(`/api/check-email?email=${encodeURIComponent(myEmail)}`)
          const data = await response.json()

          if (!data.exists) {
            setError('email', { type: 'manual', message: 'Email is not found' })
          }
        } catch (error) {
          if (error instanceof Error) console.log(error.message)
        }
      }

      fetchEmail() // call the async function
    }, 500) // 500ms delay

    return () => clearTimeout(handler)
  }, [myEmail, setError])

  return (
    <div className='min-w-lg mx-auto mt-10 px-4 py-6 bg-white rounded-2xl shadow-md'>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2 className='text-center text-2xl font-bold mb-6'>Forgot Password</h2>

        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='email'>
              Email
            </label>
            <input
              type='email'
              {...register('email')}
              id='email'
              placeholder='Enter your email'
              autoComplete='email'
              className='border border-gray-400 rounded-md px-3 py-2 w-full focus:outline-none focus:border-blue-500'
            />
            {errors && errors.email && (
              <p className='text-md text-red-500'>{errors.email.message}</p>
            )}
          </div>

          <button
            type='submit'
            disabled={isSubmitting}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white font-medium w-full focus:outline-none focus:ring-2 transition-colors duration-300 ${
              isSubmitting
                ? 'bg-blue-400 cursor-wait'
                : 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-400'
            }`}
          >
            {isSubmitting && (
              <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
            )}
            {isSubmitting ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  )
}
