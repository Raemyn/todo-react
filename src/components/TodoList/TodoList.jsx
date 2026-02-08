import { memo, useContext } from "react";
import TodoItem from "../TodoItem/TodoItem"
import { TaskContext } from "../../context/TasksContext";

const TodoList = (props) => {

  const { styles } = props
  const {
    tasks,
    filteredTasks,
  } = useContext(TaskContext)



  const hasTasks = tasks.length > 0
  const isEmptyFilteredTasks = filteredTasks?.length === 0;
  if (!hasTasks) {

    return <div className={`${styles.emptyMessage}`}>There are no tasks yet</div>

  }

  if (hasTasks && isEmptyFilteredTasks) {
    return <div className={`${styles.emptyMessage}`}>Task not found</div>
  }
  return (
    <ul className={`${styles.list}`}>
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem
          className={`${styles.item}`}
          key={task.id}
          id={task.id}
          title={task.title}
          isDone={task.isDone}
        />
      ))}
    </ul>
  )
}

export default memo(TodoList) 