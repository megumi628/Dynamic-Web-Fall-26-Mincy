import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CategorySelect from './CategorySelect'
import PriceSelect from './PriceSelect'
import FieldError from './FieldError'
import {resolveCategory} from '../categories'
import {validatePlace} from '../validation'
import {editRestaurant} from '../features/restaurantsSlice'
import {today} from '../visited'
import {
  selectRestaurants,
  selectCategories,
  selectIsRestaurantSaving,
} from '../features/selectors'

const TodoEdit = (props) => {
  // onDone closes the form; TodoItem owns whether it is open
  const {todo, onDone} = props
  const dispatch = useDispatch()
  const restaurants = useSelector(selectRestaurants)
  const categories = useSelector(selectCategories)
  const isSaving = useSelector((state) =>
    selectIsRestaurantSaving(state, todo.id)
  )

  const [title, setTitle] = useState(todo.title)
  const [choice, setChoice] = useState(todo.category || '')
  const [newName, setNewName] = useState('')
  const [note, setNote] = useState(todo.note || '')
  const [price, setPrice] = useState(todo.price || '')
  const [visitedAt, setVisitedAt] = useState(todo.visitedAt || '')
  const [errors, setErrors] = useState({})

  const handleTitleChange = (event) => {
    setTitle(event.target.value)
    setErrors({...errors, title: null})
  }

  const handleNoteChange = (event) => {
    setNote(event.target.value)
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
    if (isSaving) {
      return
    }

    // todo.id is passed so this place is not a "duplicate" of itself
    const found = validatePlace({title, choice, newName}, restaurants, todo.id)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      return
    }

    try {
      await dispatch(
        editRestaurant({
          id: todo.id,
          changes: {
            title: title.trim(),
            category: resolveCategory(choice, newName, categories),
            price,
            note: note.trim(),
            visitedAt: visitedAt || null,
          },
        })
      ).unwrap()
      onDone()
    } catch {
      // the slice shows the message; the form stays open with your changes
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 px-4 py-3.5">
      <div className="flex flex-col gap-2">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          aria-label="Restaurant name"
          aria-invalid={Boolean(errors.title)}
          className="input-apple"
        />
        <FieldError message={errors.title} />
      </div>
      <textarea
        value={note}
        onChange={handleNoteChange}
        placeholder="A short note about your visit, e.g. get the dan dan noodles"
        aria-label="Note"
        rows={2}
        className="input-apple resize-none"
      />
      <div className="flex flex-wrap items-start gap-3">
        <div className="flex min-w-0 basis-full sm:basis-0 sm:flex-[2]">
          <CategorySelect
            categories={categories}
            choice={choice}
            newName={newName}
            onChoiceChange={handleChoiceChange}
            onNewNameChange={handleNewNameChange}
            emptyLabel="No cuisine"
            error={errors.category}
          />
        </div>
        <div className="flex min-w-0 flex-1">
          <PriceSelect value={price} onChange={setPrice} emptyLabel="No price" />
        </div>
      </div>
      {todo.done && (
        <label className="flex items-center gap-2 text-[15px] text-apple-gray">
          Visited on
          <input
            type="date"
            value={visitedAt}
            onChange={handleVisitedAtChange}
            max={today()}
            className="input-apple w-auto py-1"
          />
        </label>
      )}
      <div className="flex items-center gap-4">
        <button
          disabled={isSaving}
          className="btn-apple disabled:opacity-50"
        >
          {isSaving ? 'Saving…' : 'Save'}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="text-[15px] text-apple-gray"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default TodoEdit
