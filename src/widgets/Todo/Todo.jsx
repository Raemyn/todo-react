import AddTaskForm from "@/feutures/add-task"
import SearchTaskForm from "@/feutures/search-task"
import TodoInfo from "@/feutures/stats"
import {TodoList} from "@/entities/todo"
import { TaskContext } from "@/entities/todo"
import styles from './Todo.module.scss'
const Todo = () => {




    return (

        <div className={`${styles.todo}`}>
            <h1 className={`${styles.title}`}>To Do List</h1>

            <AddTaskForm styles={styles}/>
            <SearchTaskForm styles={styles}/>
            <TodoInfo styles={styles}/>
            <TodoList styles={styles}/>
        </div>

    )
}

export default Todo