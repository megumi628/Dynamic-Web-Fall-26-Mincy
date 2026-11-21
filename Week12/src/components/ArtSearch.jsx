import {useSelector, useDispatch} from 'react-redux'
import {changeSearchTerm, changeSortOrder} from '../store'

const ArtSearch = () => {
  const dispatch = useDispatch()
  const searchTerm = useSelector((state) => state.art.searchTerm)
  const sortOrder = useSelector((state) => state.art.sortOrder)

  const handleChange = (event) => {
    dispatch(changeSearchTerm(event.target.value))
  }

  // Only the CHOICE goes into the store. The sorted list is worked out by
  // selectVisibleArt, data itself is never reordered.
  const handleSortToggle = () => {
    dispatch(changeSortOrder(sortOrder === 'priceDesc' ? 'none' : 'priceDesc'))
  }

  const sorted = sortOrder === 'priceDesc'

  return (
    <section className="flex flex-wrap items-center gap-3 border-b-4 border-ink p-5">
      <label
        htmlFor="search"
        className="text-xs font-black uppercase tracking-widest"
      >
        Search
      </label>

      <input
        id="search"
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Filter by Name"
        className="flex-1 border-4 border-ink bg-white px-3 py-2"
      />

      <button
        type="button"
        onClick={handleSortToggle}
        aria-pressed={sorted}
        className={`border-4 border-ink px-4 py-2 text-xs font-black uppercase tracking-widest ${
          sorted ? 'bg-flat-blue text-paper' : 'bg-white'
        }`}
      >
        {sorted ? 'Price: high → low' : 'Sort by price'}
      </button>
    </section>
  )
}

export default ArtSearch
