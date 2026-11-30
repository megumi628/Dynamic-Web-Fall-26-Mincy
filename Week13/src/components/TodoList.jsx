import {useSelector, shallowEqual} from 'react-redux'
import TodoItem from './TodoItem'
import {selectTodos} from '../features/todoSlice'

const TodoList = () => {
  // only the IDS. shallowEqual means: if the same ids come back in the same
  // order (e.g. after ticking a checkbox), the list does not re-render --
  // only the row whose todo changed does.
  const ids = useSelector(
    (state) => selectTodos(state).map((todo) => todo.id),
    shallowEqual
  )

  const renderedTodos = ids.map((id) => {
    return <TodoItem key={id} id={id} />
  })

  return <div>{renderedTodos}</div>
}

export default TodoList
