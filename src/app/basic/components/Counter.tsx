interface CounterProps {
  onIncrement: () => void
}

export default function Counter({ onIncrement }: CounterProps) {
  return (
    <div>
      <button
        onClick={onIncrement} // custom function call
        className='p-4 bg-red-400 text-white font-bold'
      >
        Change
      </button>
    </div>
  )
}
