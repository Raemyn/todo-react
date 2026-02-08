import Todo from "../components/Todo"
import { TaskProvider } from "../context/TasksContext"

const TasksPage = () => {
    return (
       <TaskProvider>
            <Todo />
       </TaskProvider>
    )
}

export default TasksPage