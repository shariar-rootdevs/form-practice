'use client'
import { registrationSchema } from '@/schemas/RegistrationSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'

export default function RegistrationForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showConfirmPassword, setConfirmPassword] = useState<boolean>(false)

  type RegistrationFormType = z.infer<typeof registrationSchema>
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormType>({
    resolver: zodResolver(registrationSchema),
  })

  function onSubmit(data: RegistrationFormType) {
    console.log('Submitting data ...', data)

    return new Promise<void>(resolve => {
      setTimeout(() => {
        console.log('Data submitted after delay')
        resolve()
      }, 2000)
    })
  }

  return (
    <div className='min-w-lg mx-auto mt-10 px-4 py-6 bg-white rounded-xl shadow-md'>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2 className='text-center text-2xl font-bold mb-6'>Registration</h2>

        <div className='flex flex-col gap-4'>
          {/* Username */}
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='username'>
              Username
            </label>
            <input
              type='text'
              {...register('username')}
              id='username'
              placeholder='Enter your username'
              autoComplete='username'
              className='border border-gray-400 rounded-md px-3 py-2 w-full focus:outline-none focus:border-blue-500'
            />
            {errors.username && <p className='text-md text-red-500'>{errors.username.message}</p>}
          </div>

          {/* Age */}
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='age'>
              Age
            </label>
            <input
              type='number'
              {...register('age', { valueAsNumber: true })}
              id='age'
              placeholder='Enter your age'
              className='border border-gray-400 rounded-md px-3 py-2 w-full focus:outline-none focus:border-blue-500'
            />
            {errors.age && <p className='text-md text-red-500'>{errors.age.message}</p>}
          </div>

          {/* Email */}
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
            {errors.email && <p className='text-md text-red-500'>{errors.email.message}</p>}
          </div>

          {/* Confirm Email */}
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='confirmEmail'>
              Confirm Email
            </label>
            <input
              type='email'
              {...register('confirmEmail')}
              id='confirmEmail'
              placeholder='Confirm your email'
              autoComplete='email'
              className='border border-gray-400 rounded-md px-3 py-2 w-full focus:outline-none focus:border-blue-500'
            />
            {errors.confirmEmail && (
              <p className='text-md text-red-500'>{errors.confirmEmail.message}</p>
            )}
          </div>

          {/* Password */}
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='password'>
              Password
            </label>
            <div className='border border-gray-400 rounded-md focus-within:border-blue-500 relative'>
              <input
                type={showPassword ? 'text' : 'password'}
                id='password'
                {...register('password')}
                placeholder='Enter your password'
                autoComplete='current-password'
                className='px-3 py-2 w-full pr-10 outline-none'
              />
              {showPassword ? (
                <EyeOff
                  onClick={() => setShowPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                  aria-label='Hide password'
                />
              ) : (
                <Eye
                  onClick={() => setShowPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                  aria-label='Show password'
                />
              )}
            </div>
            {errors.password && <p className='text-md text-red-500'>{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div className='flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='confirmPassword'>
              Confirm Password
            </label>
            <div className='border border-gray-400 rounded-md focus-within:border-blue-500 relative'>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id='confirmPassword'
                {...register('confirmPassword')}
                placeholder='Confirm Password'
                autoComplete='current-password'
                className='px-3 py-2 w-full pr-10 outline-none'
              />
              {showConfirmPassword ? (
                <EyeOff
                  onClick={() => setConfirmPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                  aria-label='Hide password'
                />
              ) : (
                <Eye
                  onClick={() => setConfirmPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                  aria-label='Show password'
                />
              )}
            </div>
            {errors.confirmPassword && (
              <p className='text-md text-red-500'>{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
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
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  )
}
