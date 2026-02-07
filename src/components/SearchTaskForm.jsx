import { useContext } from "react";
import Field from "./Field";
import { TaskContext } from "../context/TasksContext";

const SearchTaskForm = () => {
    const { 
        searchQuery,
        setSearchQuery,
     } = useContext(TaskContext)
    return (
        <form className="todo__form" onSubmit={(event)=>event.preventDefault()}>
        <Field
            className="todo__field"
            id="search-task"
            label="Search task"
            type="search"
            value={searchQuery}
            onInput={(event) => setSearchQuery(event.target.value)}
        />
        </form>
    )
}
export default SearchTaskForm;