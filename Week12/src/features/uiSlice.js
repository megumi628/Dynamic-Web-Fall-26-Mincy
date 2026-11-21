import {createSlice} from '@reduxjs/toolkit'

// "Am I showing only favourites?" lives here, not in favouritesSlice.
// favouritesSlice owns a fact about the prints (which ones you starred), and
// that fact is true whatever screen you are on. This slice owns facts about
// what you are currently looking at, and the favourites-only switch is
// exactly that kind of fact: it is a sibling of colourFilter, not of ids.
const uiSlice = createSlice({
  name: 'ui',

  initialState: {
    colourFilter: 'all',
    favouritesOnly: false,
  },

  reducers: {
    filterChanged(state, action) {
      state.colourFilter = action.payload
    },

    favouritesOnlyToggled(state) {
      state.favouritesOnly = !state.favouritesOnly
    },
  },
})

export const {filterChanged, favouritesOnlyToggled} = uiSlice.actions

export const selectColourFilter = (state) => state.ui.colourFilter

export const selectFavouritesOnly = (state) => state.ui.favouritesOnly

export default uiSlice.reducer

