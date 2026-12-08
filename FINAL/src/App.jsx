import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import Stats from './components/Stats'
import EatPicker from './components/EatPicker'
import TodoCreate from './components/TodoCreate'
import TodoBulkCreate from './components/TodoBulkCreate'
import TodoFilter from './components/TodoFilter'
import CategoryFilter from './components/CategoryFilter'
import PriceFilter from './components/PriceFilter'
import TodoSearch from './components/TodoSearch'
import TodoSort from './components/TodoSort'
import TodoList from './components/TodoList'
import {
  fetchRestaurants,
  dismissActionError,
} from './features/restaurantsSlice'
import {
  selectRestaurants,
  selectVisibleRestaurants,
  selectIsLoading,
  selectLoadError,
  selectActionError,
} from './features/selectors'

const App = () => {
  const dispatch = useDispatch()
  const restaurants = useSelector(selectRestaurants)
  const visible = useSelector(selectVisibleRestaurants)
  const isLoading = useSelector(selectIsLoading)
  const loadError = useSelector(selectLoadError)
  const actionError = useSelector(selectActionError)

  useEffect(() => {
    dispatch(fetchRestaurants())
  }, [dispatch])

  const isReady = !isLoading && !loadError
  const showEmpty = isReady && visible.length === 0
  const emptyMessage =
    restaurants.length === 0
      ? 'No restaurants yet. Add one above.'
      : 'No restaurants match.'

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <h1 className="mb-8 text-4xl font-semibold tracking-tight text-apple-ink sm:text-5xl">
          To-Eat List
        </h1>

        {isReady && <Stats />}
        {isReady && restaurants.length > 0 && <EatPicker />}

        <TodoCreate />
        <TodoBulkCreate />
        <TodoFilter />
        <div className="mb-5 flex flex-col gap-2 sm:flex-row">
          <TodoSearch />
          {/* three across even on a phone, so they never stack into a tower */}
          <div className="grid grid-cols-3 gap-2 sm:flex">
            <CategoryFilter />
            <PriceFilter />
            <TodoSort />
          </div>
        </div>

        {isLoading && (
          <p className="text-apple-gray">Loading your restaurants...</p>
        )}

        {actionError && (
          <div
            role="alert"
            className="mb-3 flex items-start justify-between gap-3 rounded-2xl bg-red-50 p-4 text-apple-red"
          >
            <p>{actionError}</p>
            <button
              onClick={() => dispatch(dismissActionError())}
              aria-label="Dismiss"
              className="text-xl leading-none"
            >
              ×
            </button>
          </div>
        )}

        {loadError && (
          <p role="alert" className="rounded-2xl bg-red-50 p-4 text-apple-red">
            {loadError}
          </p>
        )}

        {showEmpty ? (
          <p className="rounded-2xl bg-white p-8 text-center text-apple-gray shadow-sm">
            {emptyMessage}
          </p>
        ) : (
          <TodoList />
        )}
      </div>
    </div>
  )
}

export default App
