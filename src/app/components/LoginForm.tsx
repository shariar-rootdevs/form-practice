'use client'
import { Eye, EyeOff } from 'lucide-react'
import { FormEvent, useState } from 'react'

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false)
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log('Form submitted here')
  }
  return (
    <div className='px-4 py-5 bg-white rounded-xl shadow-md'>
      <form onSubmit={handleSubmit}>
        <h2 className='text-center text-xl font-bold'>Login</h2>{' '}
        <div className='min-w-md space-y-3'>
          <div className='w-full flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='email'>
              Email :
            </label>
            <input
              type='email'
              id='email'
              name='email'
              className='border border-gray-400 rounded-md px-2 py-1 w-full focus:outline-none focus:border-blue-500'
            />
          </div>

          <div className='w-full flex flex-col gap-2'>
            <label className='text-gray-600' htmlFor='email'>
              Password :
            </label>
            <div className='border border-gray-400 rounded-md  focus-within:border-blue-500 relative'>
              <input
                type={showPassword ? 'password' : 'text'}
                id='password'
                name='password'
                className=' px-2 py-1 w-full outline-none '
              />
              {showPassword ? (
                <EyeOff
                  onClick={() => setShowPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                />
              ) : (
                <Eye
                  onClick={() => setShowPassword(prev => !prev)}
                  size={18}
                  className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer'
                />
              )}
            </div>
          </div>

          <button
            type='submit'
            className='bg-blue-500 p-1 rounded-xl text-white font-medium cursor-pointer w-full'
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  )
}
