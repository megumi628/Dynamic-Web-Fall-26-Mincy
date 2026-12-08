import {useDispatch, useSelector} from 'react-redux'
import {setCategory} from '../features/filtersSlice'
import {selectCategories, selectActiveCategory} from '../features/selectors'

const CategoryFilter = () => {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const category = useSelector(selectActiveCategory)

  const handleChange = (event) => {
    dispatch(setCategory(event.target.value))
  }

  const renderedOptions = categories.map((name) => {
    return (
      <option key={name} value={name}>
        {name}
      </option>
    )
  })

  return (
    <select
      value={category}
      onChange={handleChange}
      aria-label="Filter by cuisine"
      className="select-apple min-w-0"
    >
      <option value="all">Cuisine</option>
      {renderedOptions}
    </select>
  )
}

export default CategoryFilter
