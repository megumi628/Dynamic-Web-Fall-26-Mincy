import {useDispatch, useSelector} from 'react-redux'
import {setSort} from '../features/filtersSlice'
import {selectFilters} from '../features/selectors'

const OPTIONS = [
  {value: 'az', label: 'A to Z'},
  {value: 'rating', label: 'Top rated'},
  {value: 'recent', label: 'Recent'},
]

const TodoSort = () => {
  const dispatch = useDispatch()
  const {sort} = useSelector(selectFilters)

  const handleChange = (event) => {
    dispatch(setSort(event.target.value))
  }

  const renderedOptions = OPTIONS.map((option) => {
    return (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    )
  })

  return (
    <select
      value={sort}
      onChange={handleChange}
      aria-label="Sort"
      className="select-apple min-w-0"
    >
      {renderedOptions}
    </select>
  )
}

export default TodoSort
