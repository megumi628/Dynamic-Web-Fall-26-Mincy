import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CategorySelect from './CategorySelect'
import {resolveCategory, OTHER} from '../categories'
import {addManyRestaurants} from '../features/restaurantsSlice'
import {selectCategories, selectIsAdding} from '../features/selectors'

const TodoBulkCreate = (props) => {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const isAdding = useSelector(selectIsAdding)
  // closed by default so the page still starts with the simple one-place form
  const [isOpen, setIsOpen] = useState(false)
  const [text, setText] = useState('')
  const [choice, setChoice] = useState('')
  const [newName, setNewName] = useState('')
  const [categoryError, setCategoryError] = useState(null)

  const handleChoiceChange = (value) => {
    setChoice(value)
    setCategoryError(null)
  }

  const handleNewNameChange = (value) => {
    setNewName(value)
    setCategoryError(null)
  }

  const handleTextChange = (event) => {
    setText(event.target.value)
  }

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const parseLine = (line, fallback) => {
    const comma = line.lastIndexOf(',')
    if (comma === -1) {
      return {title: line, category: fallback}
    }
    const title = line.slice(0, comma).trim()
    const typed = line.slice(comma + 1).trim()
    // reuse an existing spelling ("thai" -> "Thai"), same as the Other box
    const existing = categories.find(
      (category) => category.toLowerCase() === typed.toLowerCase()
    )
    return {title, category: existing || typed || fallback}
  }

  const places = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (places.length === 0 || isAdding) {
      return
    }
    if (choice === OTHER && !newName.trim()) {
      setCategoryError('Type the new cuisine, or pick one from the list.')
      return
    }
    const fallback = resolveCategory(choice, newName, categories)
    dispatch(addManyRestaurants(
      places
        .map((line) => parseLine(line, fallback))
        .filter((place) => place.title)
    ))
    setText('')
    setChoice('')
    setNewName('')
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <button
        onClick={handleToggle}
        className="-mt-3 mb-6 text-[15px] text-apple-blue"
      >
        + Add many places at once
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm"
    >
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder={'One restaurant per line, e.g.\nJoe\'s Pizza, Pizza\nXi\'an Famous Foods, Chinese\nVia Carota'}
        rows={6}
        className="input-apple resize-y"
      />
      <div className="flex items-start gap-3">
        <CategorySelect
          categories={categories}
          choice={choice}
          newName={newName}
          onChoiceChange={handleChoiceChange}
          onNewNameChange={handleNewNameChange}
          emptyLabel="Cuisine for lines without one"
          error={categoryError}
        />
        <button
          disabled={isAdding}
          className="btn-apple whitespace-nowrap disabled:opacity-50"
        >
          {isAdding ? 'Saving…' : `Add ${places.length || ''}`}
        </button>
      </div>
      <button
        type="button"
        onClick={handleToggle}
        className="self-start text-sm text-apple-gray"
      >
        Cancel
      </button>
    </form>
  )
}

export default TodoBulkCreate
