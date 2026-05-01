import './App.css'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const queryClient = new QueryClient(
  {defaultOptions: {
    queries: {
      retry: false,
    },
    
  },
}
);

function App() {
  return (    
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <h1>React Query Example</h1>
        <Todos />
      </div>  
    </QueryClientProvider>    
  )
}

function Todos() {
  const {data, isPending, error} = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos')
      return res.json()
    }
  })
  return (
    <ul>
      {isPending && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && data.map((todo: { id: number; title: string }) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
} 

export default App
