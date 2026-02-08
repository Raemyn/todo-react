import AddTaskForm from "../AddTaskForm/AddTaskForm"
import SearchTaskForm from "../SearchTaskForm/SearchTaskForm"
import TodoInfo from "../TodoInfo/TodoInfo"
import TodoList from "../TodoList/TodoList"
import { TaskContext } from "../../context/TasksContext"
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