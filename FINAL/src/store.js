import {configureStore} from '@reduxjs/toolkit'
import restaurantsReducer from './features/restaurantsSlice'
import filtersReducer from './features/filtersSlice'

export const store = configureStore({
  reducer: {
    restaurants: restaurantsReducer,
    filters: filtersReducer,
  },
})
