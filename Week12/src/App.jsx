import {useState} from 'react'
import ArtCollection from './components/ArtCollection'
import PrintShop from './components/PrintShop'

const PAGES = [
  {id: 'art', label: 'Art Collection (HW)'},
  {id: 'shop', label: 'Print Shop (class)'},
]

const App = () => {
  // Which page is showing is local UI state: only App cares about it, and it
  // is not part of either app's data. So useState, not Redux. Both pages share
  // ONE store, so switching pages does not lose anything in either of them.
  const [page, setPage] = useState('art')

  return (
    <div className="min-h-screen bg-paper text-ink">
      <nav className="flex border-b-4 border-ink">
        {PAGES.map(({id, label}) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            aria-pressed={page === id}
            className={`flex-1 border-r-4 border-ink px-4 py-2 text-xs font-black uppercase tracking-widest last:border-r-0 ${
              page === id ? 'bg-ink text-paper' : 'bg-paper'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {page === 'art' ? <ArtCollection /> : <PrintShop />}
    </div>
  )
}

export default App
