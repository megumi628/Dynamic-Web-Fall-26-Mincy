import {useState} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import {selectTotalValue, selectVisibleCount, clearCollection} from '../store'

const ArtValue = () => {
  const dispatch = useDispatch()
  const total = useSelector(selectTotalValue)
  const count = useSelector(selectVisibleCount)
  const hasArt = useSelector((state) => state.art.data.length > 0)

  // "Are you sure?" is local UI state: only this button cares about it, and it
  // is not part of the collection. So useState, not Redux.
  const [confirming, setConfirming] = useState(false)

  const handleConfirm = () => {
    dispatch(clearCollection())
    setConfirming(false)
  }

  return (
    <section className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-3 text-paper">
      <span className="text-xs font-black uppercase tracking-widest">
        Total value
      </span>

      <div className="flex items-center gap-3">
        {hasArt &&
          (confirming ? (
            <>
              <span className="text-xs font-black uppercase">Sure?</span>
              <button
                onClick={handleConfirm}
                className="border-4 border-paper bg-flat-red px-3 py-1 text-xs font-black uppercase"
              >
                Yes, clear
              </button>
              <button
                onClick={() => setConfirming(false)}
                className="border-4 border-paper px-3 py-1 text-xs font-black uppercase"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              className="border-4 border-paper px-3 py-1 text-xs font-black uppercase"
            >
              Clear all
            </button>
          ))}

        <span className="text-lg font-black">
          {count} {count === 1 ? 'piece' : 'pieces'}, ${total.toLocaleString()}
        </span>
      </div>
    </section>
  )
}

export default ArtValue
