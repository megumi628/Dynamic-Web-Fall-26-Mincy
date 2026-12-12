import {useSelector} from 'react-redux'
import {selectStats} from '../features/selectors'

const Stats = () => {
  const {total, visited, left, average, visitedThisMonth} =
    useSelector(selectStats)

  if (total === 0) {
    return null
  }

  return (
    <p className="mb-6 -mt-5 text-[15px] text-apple-gray">
      <span className="font-medium text-apple-ink">{visited}</span> of {total}{' '}
      visited · <span className="font-medium text-apple-ink">{left}</span>{' '}
      {left === 1 ? 'place' : 'places'} left to try
      {visitedThisMonth > 0 && (
        <>
          {' '}
          · <span className="font-medium text-apple-ink">{visitedThisMonth}</span>{' '}
          this month
        </>
      )}
      {average !== null && (
        <>
          {' '}
          · average{' '}
          <span className="font-medium text-amber-500">
            ★ {average.toFixed(1)}
          </span>
        </>
      )}
    </p>
  )
}

export default Stats
