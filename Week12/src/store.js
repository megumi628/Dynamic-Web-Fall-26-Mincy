import {configureStore} from '@reduxjs/toolkit'

import {
  artReducer,
  addArt,
  removeArt,
  clearCollection,
  changeSearchTerm,
  changeSortOrder,
  selectVisibleArt,
  selectTotalValue,
  selectVisibleCount,
} from './features/artSlice'

import {formReducer, changeName, changePrice} from './features/formSlice'

// Print shop slices (in-class exercise). Their components import actions and
// selectors straight from each slice file, so only the reducers are needed here.
import cartReducer from './features/cartSlice'
import uiReducer from './features/uiSlice'
import favouritesReducer from './features/favouritesSlice'

const store = configureStore({
  reducer: {
    art: artReducer,
    form: formReducer,
    cart: cartReducer,
    ui: uiReducer,
    favourites: favouritesReducer,
  },
})

export {
  store,
  changeName,
  changePrice,
  addArt,
  removeArt,
  clearCollection,
  changeSearchTerm,
  changeSortOrder,
  selectVisibleArt,
  selectTotalValue,
  selectVisibleCount,
}
