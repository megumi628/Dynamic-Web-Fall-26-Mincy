import {useDispatch, useSelector} from 'react-redux'
import {setPrice} from '../features/filtersSlice'
import {selectFilters} from '../features/selectors'
import {PRICES} from '../prices'

const PriceFilter = () => {
  const dispatch = useDispatch()
  const {price} = useSelector(selectFilters)

  const handleChange = (event) => {
    dispatch(setPrice(event.target.value))
  }

  const renderedOptions = PRICES.map((option) => {
    return (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    )
  })

  return (
    <select
      value={price}
      onChange={handleChange}
      aria-label="Filter by price"
      className="select-apple min-w-0"
    >
      <option value="all">Price</option>
      {renderedOptions}
      <option value="none">No price yet</option>
    </select>
  )
}

export default PriceFilter
