import Todo from "./components/Todo"
import { TaskProvider } from "./context/TasksContext"

const App = () => {
  return (
    <TaskProvider>
      <Todo title="To Do List" />
    </TaskProvider>

  )
}

export default App
