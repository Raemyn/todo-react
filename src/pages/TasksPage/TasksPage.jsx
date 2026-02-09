import Todo from "@/widgets/Todo"
import { TaskProvider } from "@/entities/todo"

const TasksPage = () => {
    return (
       <TaskProvider>
            <Todo />
       </TaskProvider>
    )
}

export default TasksPage