import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import TodoEdit from './TodoEdit'
import {deleteTodo, updateTodo, patchTodo} from '../api'
import {
  todoRemoved,
  todoUpdated,
  selectTodoById,
} from '../features/todoSlice'

const TodoItem = (props) => {
  const {id} = props
  const dispatch = useDispatch()
  // the row reads its todo FROM THE STORE, by id
  const todo = useSelector((state) => selectTodoById(state, id))
  // STILL local state, and still correct. Nobody else cares whether this
  // row is being edited.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = async () => {
    await deleteTodo(todo.id)
    dispatch(todoRemoved(todo.id))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = async (id, newTitle) => {
    const updated = await updateTodo({...todo, title: newTitle})
    dispatch(todoUpdated(updated))

    setShowEdit(false)
  }

  const handleToggle = async () => {
    // PATCH: send only the field that changed
    const updated = await patchTodo(todo.id, {done: !todo.done})
    dispatch(todoUpdated(updated))
  }

  if (!todo) {
    return null
  }

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={handleToggle}
          className="h-4 w-4"
        />
        <span className={todo.done ? 'text-gray-400 line-through' : ''}>
          {todo.title}
        </span>
      </label>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
