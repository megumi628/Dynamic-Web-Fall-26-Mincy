import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import TodoEdit from './TodoEdit'
import {mapLink} from '../mapLink'
import {today, formatVisited} from '../visited'
import {patchRestaurant, removeRestaurant} from '../features/restaurantsSlice'
import {
  selectCategoryColors,
  selectIsRestaurantSaving,
} from '../features/selectors'

// 0 means "not rated yet"; 1-5 are stars
const RATINGS = [0, 1, 2, 3, 4, 5]

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  const categoryColors = useSelector(selectCategoryColors)
  // true only while THIS row has a request in flight
  const isSaving = useSelector((state) =>
    selectIsRestaurantSaving(state, todo.id)
  )

  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = () => {
    dispatch(removeRestaurant(todo))
  }

  const handleToggle = () => {
    const changes = todo.done
      ? {done: false, visitedAt: null}
      : {done: true, visitedAt: today()}
    dispatch(patchRestaurant({id: todo.id, changes}))
  }

  const handleRate = (event) => {
    dispatch(
      patchRestaurant({
        id: todo.id,
        changes: {rating: Number(event.target.value)},
      })
    )
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleEditDone = () => {
    setShowEdit(false)
  }

  if (showEdit) {
    return <TodoEdit todo={todo} onDone={handleEditDone} />
  }

  const renderedRatings = RATINGS.map((stars) => {
    return (
      <option key={stars} value={stars}>
        {stars === 0 ? 'Rate it' : '★'.repeat(stars)}
      </option>
    )
  })

  return (
    <div
      className={`flex items-start justify-between gap-3 px-4 py-3.5 transition ${
        isSaving ? 'opacity-60' : ''
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <input
          type="checkbox"
          checked={Boolean(todo.done)}
          onChange={handleToggle}
          disabled={isSaving}
          aria-label={`Mark ${todo.title} as visited`}
          className="check-apple mt-0.5 disabled:cursor-wait"
        />
        <div className="min-w-0">
          {/* the name opens the place on Google Maps, in a new tab */}
          <a
            href={mapLink(todo)}
            target="_blank"
            rel="noopener noreferrer"
            className={`block break-words text-[17px] font-medium leading-snug hover:text-apple-blue hover:underline ${
              todo.done ? 'text-apple-gray' : 'text-apple-ink'
            }`}
          >
            {todo.title}
          </a>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {todo.category && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  categoryColors[todo.category]
                }`}
              >
                {todo.category}
              </span>
            )}
            {todo.price && (
              <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-xs font-semibold tracking-wide text-apple-ink">
                {todo.price}
              </span>
            )}
            {/* only a place you have actually been to can be rated */}
            {todo.done && (
              <select
                value={todo.rating || 0}
                onChange={handleRate}
                disabled={isSaving}
                aria-label={`Rating for ${todo.title}`}
                className="select-apple py-1 pl-2.5 pr-7 text-sm text-amber-500"
              >
                {renderedRatings}
              </select>
            )}
            {todo.done && todo.visitedAt && (
              <span className="text-xs text-apple-gray">
                Visited {formatVisited(todo.visitedAt)}
              </span>
            )}
            {/* no note yet on a visited place: offer to write one */}
            {todo.done && !todo.note && (
              <button
                onClick={handleEditClick}
                className="text-sm text-apple-blue"
              >
                Add a note
              </button>
            )}
          </div>
          {todo.note && (
            <p className="mt-1.5 whitespace-pre-line break-words text-sm text-apple-gray">
              {todo.note}
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 gap-4 pt-0.5 text-[15px]">
        <button onClick={handleEditClick} className="text-apple-blue">
          Edit
        </button>
        <button onClick={handleDelete} className="text-apple-red">
          Delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
