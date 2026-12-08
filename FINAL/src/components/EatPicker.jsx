import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {mapLink} from '../mapLink'
import {patchRestaurant} from '../features/restaurantsSlice'
import {
  selectRestaurants,
  selectPickCandidates,
  selectCategoryColors,
  selectFilters,
  selectActiveCategory,
} from '../features/selectors'

const EatPicker = () => {
  const dispatch = useDispatch()
  const restaurants = useSelector(selectRestaurants)
  const candidates = useSelector(selectPickCandidates)
  const categoryColors = useSelector(selectCategoryColors)
  const filters = useSelector(selectFilters)
  const activeCategory = useSelector(selectActiveCategory)

  const [pickedId, setPickedId] = useState(null)
  // true after a pick found nothing to choose from
  const [nothingLeft, setNothingLeft] = useState(false)

  const picked = restaurants.find((item) => item.id === pickedId)

  // Shown under the button so you know what the pick is drawn from.
  const narrowedBy = [
    activeCategory !== 'all' && activeCategory,
    filters.price === 'none' && 'no price yet',
    filters.price !== 'all' && filters.price !== 'none' && filters.price,
    filters.search.trim() && `"${filters.search.trim()}"`,
  ].filter(Boolean)

  const handlePick = () => {
    if (candidates.length === 0) {
      setPickedId(null)
      setNothingLeft(true)
      return
    }
    const pool =
      candidates.length > 1
        ? candidates.filter((item) => item.id !== pickedId)
        : candidates
    const choice = pool[Math.floor(Math.random() * pool.length)]
    setPickedId(choice.id)
    setNothingLeft(false)
  }

  const handleWent = async () => {
    try {
      await dispatch(
        patchRestaurant({id: picked.id, changes: {done: true}})
      ).unwrap()
    } catch {
      // the message comes from the slice; leave the card up to try again
    }
  }

  const handleClose = () => {
    setPickedId(null)
    setNothingLeft(false)
  }

  return (
    <section className="mb-6">
      <button
        onClick={handlePick}
        className="w-full rounded-2xl bg-apple-ink px-5 py-3.5 text-[17px] font-semibold text-white shadow-sm transition hover:bg-black active:scale-[0.98]"
      >
        {picked ? 'Pick again' : 'What should I eat?'}
      </button>
      <p className="mt-2 px-1 text-center text-sm text-apple-gray">
        Picks from {candidates.length}{' '}
        {candidates.length === 1 ? 'place' : 'places'} you haven’t tried
        {narrowedBy.length > 0 && <> · {narrowedBy.join(' · ')}</>}
      </p>

      {nothingLeft && (
        <p className="mt-3 rounded-2xl bg-white p-5 text-center text-apple-gray shadow-sm">
          Nothing left to try with these filters. Loosen them, or add a new
          place.
        </p>
      )}

      {picked && (
        <div
          aria-live="polite"
          className="mt-3 rounded-2xl bg-white p-5 shadow-sm ring-2 ring-apple-blue/20"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium uppercase tracking-wide text-apple-gray">
              {picked.done ? 'Been there ✓' : 'Tonight, try'}
            </p>
            <button
              onClick={handleClose}
              aria-label="Close"
              className="-mr-1 -mt-1 px-1 text-xl leading-none text-apple-gray hover:text-apple-ink"
            >
              ×
            </button>
          </div>
          <a
            href={mapLink(picked)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block break-words text-2xl font-semibold tracking-tight text-apple-ink hover:text-apple-blue hover:underline"
          >
            {picked.title}
          </a>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {picked.category && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  categoryColors[picked.category]
                }`}
              >
                {picked.category}
              </span>
            )}
            {picked.price && (
              <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-xs font-semibold tracking-wide text-apple-ink">
                {picked.price}
              </span>
            )}
          </div>
          {picked.note && (
            <p className="mt-2 whitespace-pre-line text-sm text-apple-gray">
              {picked.note}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mapLink(picked)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple"
            >
              Open in Maps
            </a>
            {!picked.done && (
              <button
                onClick={handleWent}
                className="rounded-full bg-apple-green/15 px-5 py-2.5 text-[15px] font-medium text-green-800 transition active:scale-95"
              >
                I went here
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default EatPicker
