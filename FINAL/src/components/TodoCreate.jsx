import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CategorySelect from './CategorySelect'
import PriceSelect from './PriceSelect'
import FieldError from './FieldError'
import {resolveCategory} from '../categories'
import {validatePlace} from '../validation'
import {addRestaurant} from '../features/restaurantsSlice'
import {
  selectRestaurants,
  selectCategories,
  selectIsAdding,
} from '../features/selectors'

const TodoCreate = () => {
  const dispatch = useDispatch()
  const restaurants = useSelector(selectRestaurants)
  const categories = useSelector(selectCategories)
  const isAdding = useSelector(selectIsAdding)

  const [title, setTitle] = useState('')
  // '' = no cuisine, a cuisine name, or OTHER (then newName is what counts)
  const [choice, setChoice] = useState('')
  const [newName, setNewName] = useState('')
  const [price, setPrice] = useState('')
  const [errors, setErrors] = useState({})

  // fixing a field clears its message straight away
  const handleTitleChange = (event) => {
    setTitle(event.target.value)
    setErrors({...errors, title: null})
  }

  const handleChoiceChange = (value) => {
    setChoice(value)
    setErrors({...errors, category: null})
  }

  const handleNewNameChange = (value) => {
    setNewName(value)
    setErrors({...errors, category: null})
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isAdding) {
      return
    }

    const found = validatePlace({title, choice, newName}, restaurants)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      return
    }

    try {
      await dispatch(
        addRestaurant({
          title: title.trim(),
          category: resolveCategory(choice, newName, categories),
          price,
        })
      ).unwrap()
      setTitle('')
      setChoice('')
      setNewName('')
      setPrice('')
    } catch {
      // nothing to do: the error message comes from the rejected case
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm"
    >
      <div className="flex flex-col gap-2">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Add a restaurant"
          aria-label="Restaurant name"
          aria-invalid={Boolean(errors.title)}
          className="input-apple"
        />
        <FieldError message={errors.title} />
      </div>
      <div className="flex flex-wrap items-start gap-3">
        {/* full width on a phone, sharing the row from sm up */}
        <div className="flex min-w-0 basis-full sm:basis-0 sm:flex-[2]">
          <CategorySelect
            categories={categories}
            choice={choice}
            newName={newName}
            onChoiceChange={handleChoiceChange}
            onNewNameChange={handleNewNameChange}
            emptyLabel="Cuisine (optional)"
            error={errors.category}
          />
        </div>
        <div className="flex min-w-0 flex-1">
          <PriceSelect
            value={price}
            onChange={setPrice}
            emptyLabel="Price (optional)"
          />
        </div>
        <button
          disabled={isAdding}
          className="btn-apple whitespace-nowrap disabled:opacity-50"
        >
          {isAdding ? 'Saving…' : 'Add'}
        </button>
      </div>
    </form>
  )
}

export default TodoCreate
