import './App.css'

type Props = {
  name: string
}

const App = ({ name }: Props) => {
  return <div className="flex justify-center items-center h-screen bg-gray-900 underline text-white text-3xl">Hello {name}</div>
}
export default App