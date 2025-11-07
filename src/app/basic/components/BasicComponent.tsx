interface BasicComponentProps {
  name: string
  age: number
  isStudent: boolean
}
export default function BasicComponent({ name }: BasicComponentProps) {
  return (
    <div>
      <p>{`My Name is ${name || ''}`}</p>
    </div>
  )
}
