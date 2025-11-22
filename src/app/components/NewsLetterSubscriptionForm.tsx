'use client'
import { newsLetterFromSchema } from '@/schemas/newsLetterSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'

export default function NewsLetterSubscriptionForm() {
  // const [validEmail, setValidEmail] = useState<boolean>(false)
  type newsLetterFormType = z.infer<typeof newsLetterFromSchema>
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<newsLetterFormType>({ resolver: zodResolver(newsLetterFromSchema) })

  function onSubmit(data: newsLetterFormType) {
    console.log('Submitting data ...', data)
  }

  const myEmail = watch('email')
  console.log('Email Value from watch method', myEmail)

  useEffect(() => {
    if (!myEmail) {
      setError('email', { type: 'manual', message: ' ' })
      return
    }

    // debouncing

    const handler = setTimeout(() => {
      const fetchEmail = async () => {
        try {
          const response = await fetch(`/api/check-email?email=${encodeURIComponent(myEmail)}`)
          const data = await response.json()
          console.log('The data existence is', data)

          if (data.exists) {
            setError('email', { type: 'manual', message: 'Email Already Exists' })
          }
        } catch (error) {
          if (error instanceof Error) {
            console.log(error.message)
          }
        }
      }
      fetchEmail()
    }, 500)

    return () => clearInterval(handler)
  }, [myEmail, setError])

  return (
    <div className='min-w-lg mx-auto mt-10 px-4 py-6 bg-white rounded-2xl shadow-md'>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2 className='text-center text-2xl font-bold mb-6'>Newsletter Subscription</h2>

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
            disabled={isSubmitting || !!errors.email}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white font-medium w-full transition-colors duration-300 
    ${
      isSubmitting || !!errors.email
        ? 'bg-gray-300 cursor-not-allowed'
        : 'bg-blue-500 hover:bg-blue-600 cursor-pointer'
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
