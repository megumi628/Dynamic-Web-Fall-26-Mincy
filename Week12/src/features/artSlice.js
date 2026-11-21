/*
 * HW 2 
 * sortOrder is state: it stores the user’s sort preference, just like searchTerm.
 * The sorted array is derived state: computed from data, sortOrder and searchTerm via a selector on render.
 * We don’t store it separately to avoid stale copies; data stays unmodified, sorting only affects the view.
 */

import {createSlice, createSelector, nanoid} from '@reduxjs/toolkit'

const artSlice = createSlice({
  name: 'art',

  initialState: {
    searchTerm: '',
    // 'none' = order the pieces were added, 'priceDesc' = highest price first
    sortOrder: 'none',
    data: [],
  },

  reducers: {
    changeSearchTerm(state, action) {
      state.searchTerm = action.payload
    },

    changeSortOrder(state, action) {
      state.sortOrder = action.payload
    },

    addArt(state, action) {
      state.data.push({
        id: nanoid(),
        name: action.payload.name,
        price: action.payload.price,
      })
    },

    // here we assume we receive the id of the item to delete via action.payload
    removeArt(state, action) {
      // remember that state here is just state.data, once out of this file its state.art.data
      state.data = state.data.filter((item) => item.id !== action.payload)
    },

    // HW 3 
    // The "are you sure?" confirmation is local to this button flow.
    // It doesn’t belong in Redux: no other parts of the app need it,
    // it shouldn’t persist across re-renders or appear in devtools time travel.
    // Keep it in useState inside ArtValue. Redux only receives a single action after user confirmation.

    clearCollection(state) {
      state.data = []
    },
  },
})

export const {
  changeSearchTerm,
  changeSortOrder,
  addArt,
  removeArt,
  clearCollection,
} = artSlice.actions

// Selectors live next to the slice that owns the data, Both of these answer a question about the art
// so this is where they belong, and it is the only file that knows the shape of state.art
export const selectVisibleArt = createSelector(
  // select and destructure out data, searchTerm, sortOrder
  [
    (state) => state.art.data,
    (state) => state.art.searchTerm,
    (state) => state.art.sortOrder,
  ],

  (data, searchTerm, sortOrder) => {
    // filter() already returns a new array, so sorting it never touches state.art.data
    const visible = data.filter((art) =>
      art.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (sortOrder === 'priceDesc') {
      visible.sort((a, b) => b.price - a.price)
    }
    return visible
  }
)

export const selectTotalValue = createSelector([selectVisibleArt], (visible) =>
  visible.reduce((running, art) => running + art.price, 0)
)

// HW 1 a count of a list we already have is not state, it is a selector.
export const selectVisibleCount = createSelector(
  [selectVisibleArt],
  (visible) => visible.length
)

export const artReducer = artSlice.reducer
