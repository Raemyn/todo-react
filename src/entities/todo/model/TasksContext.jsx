import { Children, createContext, useCallback, useEffect, useMemo, useState } from "react";
import useTasks from "./useTasks";

export const TaskContext = createContext({});

export const TaskProvider = (props) => {
    const { children } = props

    const {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTask,
        toggleTaskComplete,
        addTask,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery
    } = useTasks()

    return (
        <TaskContext.Provider
            value={{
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
            }}
        >
            {children}
        </TaskContext.Provider>
    )
}