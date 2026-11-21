/* PART 6: SHOW ONLY FAVOURITES

   Which slice owns "am I showing only favourites"?
   The ui slice. favouritesSlice owns a fact about the prints (which ones you
   starred), and that fact stays true whatever you happen to be looking at.
   "Show only favourites" is a fact about the current view, the same kind of
   thing as colourFilter, so it sits next to colourFilter in state.ui. If it
   lived in favouritesSlice, a reload-safe "my favourites" list would end up
   tangled with a temporary viewing preference.

   What happens when both filters are on?
   They stack (AND). Blue + favourites-only shows only blue prints that you
   starred. Neither control turns the other off. I think that is what a user
   expects because the two controls look like separate switches, and on most
   shopping sites filters narrow each other down. If the result is empty, the
   grid says so rather than just going blank, so it doesn't look broken.

   Where does the combining happen?
   Here in Catalog.jsx, next to where the colour filter already ran.
   I tried the selector version first: a selectVisiblePrints in uiSlice.js
   that read state.ui and state.favourites and returned PRINTS.filter(...).
   It worked, but I ran into two problems:
     1. react-redux logged "Selector selectVisiblePrints returned a different
        result when called with the same parameters". .filter() builds a new
        array on every call, and useSelector compares results by reference,
        so Catalog re-rendered on EVERY dispatch, even Add to cart, which has
        nothing to do with the grid. Fixing that needs a memoised selector
        (createSelector), which we haven't covered yet.
     2. The selector had no natural home. It reads two slices (ui and
        favourites) AND has to import PRINTS, which isn't state at all. Putting
        it in uiSlice.js means uiSlice now knows about the catalogue and about
        the shape of another slice, which is what keeping slices separate was
        supposed to avoid.
   So the component reads the small facts from the store with simple
   selectors (colourFilter, favouritesOnly, favourite ids) and does the
   filtering itself on the plain PRINTS list. A selector would be the better
   choice once memoisation is on the table, because then any other component
   could ask for "the visible prints" too.
*/
import {useSelector, useDispatch} from 'react-redux'
import {PRINTS} from '../data/prints'
import {itemAdded} from '../features/cartSlice'
import {
  filterChanged,
  favouritesOnlyToggled,
  selectColourFilter,
  selectFavouritesOnly,
} from '../features/uiSlice'
import {favouriteToggled, selectFavouriteIds} from '../features/favouritesSlice'

const SWATCH = {
  red: 'bg-flat-red',
  blue: 'bg-flat-blue',
  yellow: 'bg-flat-yellow',
}

const FILTERS = ['all', 'red', 'blue', 'yellow']

const Catalog = () => {
  const dispatch = useDispatch()
  const colourFilter = useSelector(selectColourFilter)
  const favouritesOnly = useSelector(selectFavouritesOnly)
  const favouriteIds = useSelector(selectFavouriteIds)

  const visible = PRINTS.filter((print) => {
    const colourMatches = colourFilter === 'all' || print.colour === colourFilter
    const favouriteMatches = !favouritesOnly || favouriteIds.includes(print.id)
    return colourMatches && favouriteMatches
  })

  return (
    <section>
      <div className="flex border-b-4 border-ink">
        {FILTERS.map((filter) => {
          const isActive = filter === colourFilter

          return (
            <button
              key={filter}
              onClick={() => dispatch(filterChanged(filter))}
              className={`flex-1 border-r-4 border-ink px-2 py-2 text-xs font-black uppercase ${
                isActive ? 'bg-ink text-paper' : 'bg-paper'
              }`}
            >
              {filter}
            </button>
          )
        })}

        <button
          onClick={() => dispatch(favouritesOnlyToggled())}
          aria-pressed={favouritesOnly}
          className={`flex-1 border-r-4 border-ink px-2 py-2 text-xs font-black uppercase ${
            favouritesOnly ? 'bg-flat-red text-paper' : 'bg-paper'
          }`}
        >
          ★ only
        </button>
      </div>

      {visible.length === 0 && (
        <p className="border-b-4 border-ink px-4 py-6 text-sm">
          No prints match these filters.
        </p>
      )}

      <ul className="grid grid-cols-2">
        {visible.map((print) => {
          // Read from the store, not useState: one method, no loop.
          const isFavourite = favouriteIds.includes(print.id)

          return (
            <li key={print.id} className="border-b-4 border-r-4 border-ink">
              <div className={`h-28 ${SWATCH[print.colour]}`} />

              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <div>
                  <p className="text-sm font-black uppercase">{print.title}</p>
                  <p className="text-xs">${print.price}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => dispatch(favouriteToggled(print.id))}
                    aria-pressed={isFavourite}
                    aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
                    className={`border-4 border-ink px-2 py-1 text-xs font-black ${
                      isFavourite ? 'bg-ink text-paper' : 'bg-paper'
                    }`}
                  >
                    {isFavourite ? '★ FAV' : '☆'}
                  </button>

                  <button
                    onClick={() => dispatch(itemAdded(print))}
                    className="border-4 border-ink bg-flat-yellow px-3 py-1 text-xs font-black uppercase"
                  >
                    Add
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Catalog
