import {OTHER} from '../categories'
import FieldError from './FieldError'

const CategorySelect = (props) => {
  const {
    categories,
    choice,
    newName,
    onChoiceChange,
    onNewNameChange,
    emptyLabel,
    error,
  } = props

  const handleChoiceChange = (event) => {
    onChoiceChange(event.target.value)
  }

  const handleNewNameChange = (event) => {
    onNewNameChange(event.target.value)
  }

  const renderedOptions = categories.map((name) => {
    return (
      <option key={name} value={name}>
        {name}
      </option>
    )
  })

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <select
        value={choice}
        onChange={handleChoiceChange}
        aria-label="Cuisine"
        className="select-apple w-full"
      >
        <option value="">{emptyLabel}</option>
        {renderedOptions}
        <option value={OTHER}>Other (add a new cuisine)...</option>
      </select>

      {choice === OTHER && (
        <input
          type="text"
          value={newName}
          onChange={handleNewNameChange}
          placeholder="New cuisine, e.g. Mexican"
          aria-invalid={Boolean(error)}
          className="input-apple"
        />
      )}
      <FieldError message={error} />
    </div>
  )
}

export default CategorySelect
