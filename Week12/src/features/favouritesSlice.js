import {createSlice} from '@reduxjs/toolkit'

const favouritesSlice = createSlice({
  name: 'favourites',

  // Just the ids, e.g. ['p1', 'p4']. The prints themselves live in
  // data/prints.js and are not state, so this slice only remembers WHICH
  // prints were starred, never WHAT a print is.
  initialState: {
    ids: [],
  },

  reducers: {
    // One reducer, not two. With favouriteAdded / favouriteRemoved the button
    // would have to know whether the print is already a favourite in order to
    // pick which action to send, so that decision would leak into the
    // component; with a toggle the button only says "this one", and the slice
    // that owns the list decides what that means.
    favouriteToggled(state, action) {
      const id = action.payload

      if (state.ids.includes(id)) {
        // Reassign style: replace the array with a filtered copy.
        state.ids = state.ids.filter((entry) => entry !== id)
        return
      }

      // Mutate style: Immer turns this push into a new array for us.
      state.ids.push(id)
    },

    favouritesCleared(state) {
      state.ids = []
    },
  },
})

export const {favouriteToggled, favouritesCleared} = favouritesSlice.actions

/* Selectors live next to the slice that owns the data, same as cartSlice. */

export const selectFavouriteIds = (state) => state.favourites.ids

export const selectFavouriteCount = (state) => state.favourites.ids.length

export default favouritesSlice.reducer
