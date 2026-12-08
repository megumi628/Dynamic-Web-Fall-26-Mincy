import {useSelector} from 'react-redux'
import TodoItem from './TodoItem'
import {selectVisibleRestaurants} from '../features/selectors'

const TodoList = () => {
  const restaurants = useSelector(selectVisibleRestaurants)

  const renderedTodos = restaurants.map((todo) => {
    return <TodoItem key={todo.id} todo={todo} />
  })

  // one rounded white card, rows separated by hairlines (like iOS Settings)
  return (
    <div className="divide-y divide-black/5 overflow-hidden rounded-2xl bg-white shadow-sm">
      {renderedTodos}
    </div>
  )
}

export default TodoList
