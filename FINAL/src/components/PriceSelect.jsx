import {PRICES} from '../prices'

const PriceSelect = (props) => {
  const {value, onChange, emptyLabel} = props

  const handleChange = (event) => {
    onChange(event.target.value)
  }

  const renderedOptions = PRICES.map((price) => {
    return (
      <option key={price.value} value={price.value}>
        {price.label}
      </option>
    )
  })

  return (
    <select
      value={value}
      onChange={handleChange}
      aria-label="Price"
      className="select-apple min-w-0 flex-1"
    >
      <option value="">{emptyLabel}</option>
      {renderedOptions}
    </select>
  )
}

export default PriceSelect
