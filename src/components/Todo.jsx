import { useEffect, useState } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"

const Todo = () => {

    const [tasks, setTasks] = useState(() => {

        const savedTasks = localStorage.getItem('tasks')

        if (savedTasks) return JSON.parse(savedTasks)
        return [
            {
                id: 'task-1',
                title: 'Task 1',
                isDone: false
            },
            {
                id: 'task-2',
                title: 'Task 2',
                isDone: false
            },
            {
                id: 'task-3',
                title: 'Task 3',
                isDone: true
            }
        ];
    });

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const deleteAllTask = () => {
        const isConfirm = window.confirm('Are you sure you want to delete all?');
        if (isConfirm) setTasks([]);
    }

    const deleteTask = (taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        );
    }

    const toggleTaskComplete = (taskId, isDone) => {

        setTasks(
            tasks.map((task) => {
                if (task.id === taskId) {
                    return { ...task, isDone }
                }
                return task
            })
        );
    }

    const addTask = () => {
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title: newTaskTitle,
                isDone: false
            }
            setTasks([...tasks, newTask])
            setNewTaskTitle('')
            setSearchQuery('')
        }
    }
    const clearSearchQuery = searchQuery.trim().toLowerCase();
    const filteredTasks  = clearSearchQuery.length > 0
        ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
        : null

    useEffect(() => {
        setTasks(JSON.parse(localStorage.getItem('tasks')))
    }, [searchQuery])


    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>

            <AddTaskForm
                addTask={addTask}
                newTaskTitle={newTaskTitle}
                setNewTaskTitle={setNewTaskTitle}
            />
            <SearchTaskForm
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
            <TodoInfo
                total={tasks.length}
                done={tasks.filter(({ isDone }) => isDone).length}
                onDeleteAllButtonClick={deleteAllTask}

            />
            <TodoList tasks={tasks}
                filteredTasks={filteredTasks}
                onDeleteTaskButtonClick={deleteTask}
                onTaskCompleteChange={toggleTaskComplete}
            />
        </div>
    )
}

export default Todo