interface ChildProps {
  value: number
  onChange: React.Dispatch<React.SetStateAction<number>>
}

export default function Child({ value, onChange }: ChildProps) {
  return (
    <div>
      <input
        type='number'
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className='border border-black p-3 bg-white rounded-md'
      />
    </div>
  )
}
