import { useContext, useState } from 'react'
import Button from '../Button/Button'
import Field from "../Field/Field"
import { TaskContext } from '../../context/TasksContext'

const AddTaskForm = (props) => {
  const {styles}=props
  const {
    addTask,
    newTaskTitle,
    setNewTaskTitle
  } = useContext(TaskContext)

  const [error, setError] = useState('');

  const clearNewTaskTitle = newTaskTitle.trim()
  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

  const onSubmit = (event) => {
    event.preventDefault()
    if (!isNewTaskTitleEmpty) {
      addTask(clearNewTaskTitle)
    }

  }

  const onInput = (event) => {
    const {value}=event.target
    const clearValue = value.trim()
    const hasOnlySpaces = value.length > 0 && clearValue.length === 0

    setNewTaskTitle(value)
    setError(hasOnlySpaces ? 'The task connot be empty' : '')
  }

  return (
    <form className={`${styles.form}`} onSubmit={onSubmit}>
      <Field
        className={`${styles.field}`}
        id="new-task"
        label="New task title"
        value={newTaskTitle}
        error={error}
        onInput={onInput}

      />
      <Button
        type="submit"
        isDisabled={isNewTaskTitleEmpty}
      >
        Add
      </Button>
    </form>
  )
}
export default AddTaskForm