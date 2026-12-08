import {useDispatch, useSelector} from 'react-redux'
import {setStatus} from '../features/filtersSlice'
import {selectFilters} from '../features/selectors'

const FILTERS = [
  {value: 'all', label: 'All'},
  {value: 'active', label: 'To try'},
  {value: 'done', label: 'Visited'},
]

const TodoFilter = () => {
  const dispatch = useDispatch()
  const {status} = useSelector(selectFilters)

  const renderedButtons = FILTERS.map((item) => {
    const isSelected = item.value === status
    const style = isSelected
      ? 'bg-white text-apple-ink shadow-sm'
      : 'text-apple-gray'

    return (
      <button
        key={item.value}
        onClick={() => dispatch(setStatus(item.value))}
        aria-pressed={isSelected}
        className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition ${style}`}
      >
        {item.label}
      </button>
    )
  })

  return (
    <div className="mb-3 flex gap-1 rounded-xl bg-black/[0.06] p-1">
      {renderedButtons}
    </div>
  )
}

export default TodoFilter
