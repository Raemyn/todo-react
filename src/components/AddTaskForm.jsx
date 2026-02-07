import { useContext } from 'react'
import Button from './Button'
import Field from "./Field"
import { TaskContext } from '../context/TasksContext'

const AddTaskForm = () => {
  const {
    addTask,
    newTaskTitle,
    setNewTaskTitle
  } = useContext(TaskContext)

  const onSubmit = (event) => {
    event.preventDefault()
    addTask()
  }
  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        className="todo__field"
        id="new-task"
        label="New task title"
        value={newTaskTitle}
        onInput={(event) => setNewTaskTitle(event.target.value)}

      />
      <Button type="submit">Add</Button>
    </form>
  )
}
export default AddTaskForm