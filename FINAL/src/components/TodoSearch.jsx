import {useDispatch, useSelector} from 'react-redux'
import {setSearch} from '../features/filtersSlice'
import {selectFilters} from '../features/selectors'

// Still a controlled input: value comes from the store, onChange dispatches.
const TodoSearch = () => {
  const dispatch = useDispatch()
  const {search} = useSelector(selectFilters)

  const handleChange = (event) => {
    dispatch(setSearch(event.target.value))
  }

  return (
    <input
      type="search"
      value={search}
      onChange={handleChange}
      placeholder="Search"
      aria-label="Search restaurants"
      className="input-apple min-w-0 flex-1"
    />
  )
}

export default TodoSearch
