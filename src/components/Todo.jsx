import { useCallback, useEffect, useMemo, useState } from "react"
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

    const deleteAllTask = useCallback(() => {
        const isConfirm = window.confirm('Are you sure you want to delete all?');
        if (isConfirm) setTasks([]);
    }, [])


    const deleteTask = useCallback((taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        );
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {

        setTasks(
            tasks.map((task) => {
                if (task.id === taskId) {
                    return { ...task, isDone }
                }
                return task
            })
        );
    }, [tasks])

    const addTask = useCallback(() => {
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title: newTaskTitle,
                isDone: false
            }
            setTasks((prevTask)=>{[...prevTask, newTask]})
            setNewTaskTitle('')
            setSearchQuery('')
        }
    }, [newTaskTitle])

    const doneTasks = useMemo(() => {
        return tasks.filter(({ isDone }) => isDone).length;
    }, [tasks])

    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase();
        return clearSearchQuery.length > 0
            ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [searchQuery, tasks])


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
                done={doneTasks}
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