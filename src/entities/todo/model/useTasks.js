import { useCallback, useEffect, useMemo, useState } from "react";
import tasksAPI from "@/shared/api/tasks";

const useTasks = () => {


    const [tasks, setTasks] = useState([])

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [searchQuery, setSearchQuery] = useState('');





    const deleteAllTask = useCallback(() => {
        const isConfirm = window.confirm('Are you sure you want to delete all?');
        if (isConfirm) {
            tasksAPI.deleteAll(tasks).then(() => { setTasks([]) })
        }

    }, [tasks])


    const deleteTask = useCallback((taskId) => {
        tasksAPI.delete(taskId)
            .then(() => {
                setTasks(
                    tasks.filter((task) => task.id !== taskId)
                );
            })
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {
        tasksAPI.toggleComplete(taskId, isDone)
            .then(() => {
                setTasks(
                    tasks.map((task) => {
                        if (task.id === taskId) {
                            return { ...task, isDone }
                        }
                        return task
                    })
                );
            })
    }, [tasks])


    const addTask = useCallback((title) => {

        const newTask = {
            title,
            isDone: false
        }

        tasksAPI.add(newTask)
            .then((addedTask) => {
                setTasks((prevTask) => [...prevTask, addedTask])
                setNewTaskTitle('')
                setSearchQuery('')
            })
    }, [])



    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase();
        return clearSearchQuery.length > 0
            ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [searchQuery, tasks])


    useEffect(() => {
        tasksAPI.getAll().then(setTasks)
    }, [])





    return {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTask,
        toggleTaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        addTask,
    }
}

export default useTasks