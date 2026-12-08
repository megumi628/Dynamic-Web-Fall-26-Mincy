import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import * as api from '../api'

const friendlyMessage = (error, whatFailed) => {
  // no response at all: the server is not running
  if (!error.response) {
    return `${whatFailed}. Could not reach the server. Is \`npm run server\` running?`
  }
  if (error.response.status === 404) {
    return `${whatFailed}. That place is not on the server any more. Refresh the page.`
  }
  return `${whatFailed}. The server said ${error.response.status}.`
}

export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetch',
  async (_, {rejectWithValue}) => {
    try {
      return await api.fetchTodos()
    } catch (error) {
      return rejectWithValue(friendlyMessage(error, 'Could not load your list'))
    }
  }
)

// fields is {title, category, price} from the create form
export const addRestaurant = createAsyncThunk(
  'restaurants/add',
  async (fields, {rejectWithValue}) => {
    try {
      return await api.createTodo(fields)
    } catch (error) {
      return rejectWithValue(
        friendlyMessage(error, `Could not save "${fields.title}"`)
      )
    }
  }
)

export const addManyRestaurants = createAsyncThunk(
  'restaurants/addMany',
  async (places, {getState, dispatch, rejectWithValue}) => {
    const known = new Set(
      getState().restaurants.items.map((item) => item.title.toLowerCase())
    )
    const fresh = places.filter((place) => {
      const key = place.title.toLowerCase()
      if (known.has(key)) {
        return false
      }
      known.add(key)
      return true
    })

    for (const place of fresh) {
      try {
        // unwrap() turns a rejected addRestaurant back into a thrown error
        await dispatch(addRestaurant(place)).unwrap()
      } catch {
        return rejectWithValue(
          `Could not save "${place.title}" or anything after it. Is \`npm run server\` running?`
        )
      }
    }
    return {added: fresh.length, skipped: places.length - fresh.length}
  }
)

export const removeRestaurant = createAsyncThunk(
  'restaurants/remove',
  async (restaurant, {rejectWithValue}) => {
    try {
      await api.deleteTodo(restaurant.id)
    } catch (error) {
      return rejectWithValue(
        friendlyMessage(error, `Could not delete "${restaurant.title}"`)
      )
    }
    return restaurant.id
  }
)

export const editRestaurant = createAsyncThunk(
  'restaurants/edit',
  async ({id, changes}, {getState, rejectWithValue}) => {
    const current = getState().restaurants.items.find((item) => item.id === id)
    try {
      return await api.updateTodo({...current, ...changes})
    } catch (error) {
      return rejectWithValue(
        friendlyMessage(error, 'Could not save your changes')
      )
    }
  }
)

export const patchRestaurant = createAsyncThunk(
  'restaurants/patch',
  async ({id, changes}, {rejectWithValue}) => {
    try {
      return await api.patchTodo(id, changes)
    } catch (error) {
      return rejectWithValue(
        friendlyMessage(error, 'Could not update that place')
      )
    }
  }
)

const replaceItem = (state, updated) => {
  const index = state.items.findIndex((item) => item.id === updated.id)
  if (index !== -1) {
    state.items[index] = updated
  }
}

const restaurantsSlice = createSlice({
  name: 'restaurants',

  initialState: {
    items: [],
    isLoading: true,
    // the list could not load at all
    loadError: null,
    // one action went wrong (or a notice like "skipped 2 duplicates")
    actionError: null,
    // the add form's button
    isAdding: false,
    savingIds: {},
  },

  reducers: {
    dismissActionError: (state) => {
      state.actionError = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.isLoading = true
        state.loadError = null
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.items = action.payload
        state.isLoading = false
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.isLoading = false
        state.loadError = action.payload
      })

      .addCase(addRestaurant.pending, (state) => {
        state.isAdding = true
        state.actionError = null
      })
      .addCase(addRestaurant.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.isAdding = false
      })
      .addCase(addRestaurant.rejected, (state, action) => {
        state.isAdding = false
        state.actionError = action.payload
      })

      .addCase(addManyRestaurants.pending, (state) => {
        state.actionError = null
      })
      .addCase(addManyRestaurants.fulfilled, (state, action) => {
        const {skipped} = action.payload
        if (skipped > 0) {
          state.actionError = `Skipped ${skipped} ${
            skipped === 1 ? 'place' : 'places'
          } already on your list.`
        }
      })
      .addCase(addManyRestaurants.rejected, (state, action) => {
        state.actionError = action.payload
      })

      .addCase(removeRestaurant.pending, (state, action) => {
        state.actionError = null
        state.items = state.items.filter(
          (item) => item.id !== action.meta.arg.id
        )
      })
      .addCase(removeRestaurant.rejected, (state, action) => {
        state.items.push(action.meta.arg)
        state.actionError = `${action.payload} It has been put back.`
      })

      .addCase(editRestaurant.pending, (state, action) => {
        state.actionError = null
        state.savingIds[action.meta.arg.id] = true
      })
      .addCase(editRestaurant.fulfilled, (state, action) => {
        replaceItem(state, action.payload)
        delete state.savingIds[action.meta.arg.id]
      })
      .addCase(editRestaurant.rejected, (state, action) => {
        state.actionError = action.payload
        delete state.savingIds[action.meta.arg.id]
      })

      .addCase(patchRestaurant.pending, (state, action) => {
        state.actionError = null
        state.savingIds[action.meta.arg.id] = true
      })
      .addCase(patchRestaurant.fulfilled, (state, action) => {
        replaceItem(state, action.payload)
        delete state.savingIds[action.meta.arg.id]
      })
      .addCase(patchRestaurant.rejected, (state, action) => {
        state.actionError = `${action.payload} Nothing was changed.`
        delete state.savingIds[action.meta.arg.id]
      })
  },
})

export const {dismissActionError} = restaurantsSlice.actions

export default restaurantsSlice.reducer
