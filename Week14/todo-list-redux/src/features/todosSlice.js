import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import * as api from '../api'

/* ---------------------------------------------------------------
   The thunks.

   createAsyncThunk takes a type-prefix string and a function that
   returns a promise. It hands you back something you can dispatch,
   and it dispatches THREE actions on your behalf as the promise
   moves: pending, fulfilled, rejected.

   What you return from the function becomes action.payload on the
   fulfilled action. That is the whole contract.
   --------------------------------------------------------------- */

/* ---------------------------------------------------------------
   HOMEWORK 2: rejectWithValue

   Q: What does the second argument to a thunk's function give you?
   A: It is the `thunkAPI` object. It hands the thunk the tools of the
      store it is running in: `rejectWithValue` (reject with a payload
      I choose instead of the thrown error), `fulfillWithValue`,
      `dispatch` (dispatch other actions from inside the thunk),
      `getState` (read the whole Redux state), `signal` (an AbortSignal
      so the request can be cancelled), `requestId`, and `extra`.
      One other thing besides rejectWithValue: `getState`.

   Without rejectWithValue, the rejected case only gets `action.error`,
   a serialized copy of the thrown error ("Request failed with status
   code 404", name, stack). It never contains the server's response
   body, and its message is written for developers, not users. With
   rejectWithValue, whatever I return lands in `action.payload` on the
   rejected action, so the reducer can show a sentence I wrote.
   --------------------------------------------------------------- */

// Turn an axios error into a sentence a person can read.
const friendlyMessage = (error, whatFailed) => {
  // no response at all: the server is not running / not reachable
  if (!error.response) {
    return `${whatFailed}: could not reach the server. Is \`npm run server\` running?`
  }
  if (error.response.status === 404) {
    return `${whatFailed}: that todo is not on the server any more.`
  }
  return `${whatFailed}: the server said ${error.response.status}.`
}

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  return await api.fetchTodos()
})

export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (title, {rejectWithValue}) => {
    try {
      // the server sends back the whole todo, with its id
      return await api.createTodo(title)
    } catch (error) {
      return rejectWithValue(friendlyMessage(error, 'That did not save'))
    }
  }
)

export const removeTodo = createAsyncThunk(
  'todos/removeTodo',
  async (id, {rejectWithValue}) => {
    try {
      await api.deleteTodo(id)
    } catch (error) {
      return rejectWithValue(friendlyMessage(error, 'Could not delete'))
    }
    // the server returns nothing useful, so we return the id ourselves.
    // The reducer needs to know WHICH one went.
    return id
  }
)

export const editTodo = createAsyncThunk('todos/editTodo', async (todo) => {
  return await api.updateTodo(todo)
})

// HOMEWORK 1: the toggle. Sends the whole todo with `done` flipped (PUT
// replaces the record) and returns what the server saved.
export const toggleTodo = createAsyncThunk(
  'todos/toggleTodo',
  async (todo, {rejectWithValue}) => {
    try {
      return await api.updateTodo({...todo, done: !todo.done})
    } catch (error) {
      return rejectWithValue(friendlyMessage(error, 'Could not update'))
    }
  }
)

/* ---------------------------------------------------------------
   HOMEWORK 1: which shape of state can say "THIS row is saving"?

   I picked `savingIds`: an object keyed by todo id, where
   savingIds[7] === true means todo 7 has a request in flight. pending
   adds the id (from action.meta.arg, which is the argument the thunk
   was dispatched with), fulfilled and rejected remove it, so each row
   only ever looks up its own key. The other option was to put a flag
   on each todo itself (todo.isSaving), which works but mixes UI state
   into the data we PUT back to the server, so every request would have
   to strip it out first or it ends up saved in db.json.

   Clicking the same row twice quickly: the checkbox is disabled while
   the first request is in flight, so the second click never happens.
   --------------------------------------------------------------- */

const todosSlice = createSlice({
  name: 'todos',

  initialState: {
    items: [],
    isLoading: true,
    isSaving: false,
    savingIds: {},
    error: null,
  },

  // Empty. Look at it. Every reducer we wrote last class was really a
  // response to something a request did, and all of those have moved.
  reducers: {},

  // extraReducers is for actions this slice did not define: the three
  // each thunk dispatches. `builder` gives you addCase, which takes the
  // action and the reducer that answers it.
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload
        state.isLoading = false
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.isLoading = false
        // action.error is built for us from the thrown error
        state.error = 'Could not reach the server. Is `npm run server` running?'
        console.error(action.error.message)
      })

      .addCase(addTodo.pending, (state) => {
        state.isSaving = true
        state.error = null
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.isSaving = false
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.isSaving = false
        // action.payload is the string we passed to rejectWithValue
        state.error = action.payload
      })

      .addCase(removeTodo.pending, (state) => {
        state.error = null
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        const id = action.payload
        state.items = state.items.filter((todo) => todo.id !== id)
      })
      .addCase(removeTodo.rejected, (state, action) => {
        state.error = action.payload
      })

      .addCase(editTodo.fulfilled, (state, action) => {
        const updated = action.payload
        const todo = state.items.find((item) => item.id === updated.id)

        if (todo) {
          todo.title = updated.title
        }
      })

      .addCase(toggleTodo.pending, (state, action) => {
        // meta.arg is the todo we dispatched with
        state.savingIds[action.meta.arg.id] = true
        state.error = null
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const updated = action.payload
        const todo = state.items.find((item) => item.id === updated.id)

        if (todo) {
          todo.done = updated.done
        }
        delete state.savingIds[updated.id]
      })
      .addCase(toggleTodo.rejected, (state, action) => {
        delete state.savingIds[action.meta.arg.id]
        state.error = action.payload
      })
  },
})

export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectIsSaving = (state) => state.todos.isSaving
export const selectError = (state) => state.todos.error
export const selectTodoCount = (state) => state.todos.items.length

// how many are LEFT, not how many exist
export const selectTodosLeft = (state) =>
  state.todos.items.filter((todo) => !todo.done).length

// a selector that takes an argument: "is THIS row saving?"
export const selectIsTodoSaving = (state, id) =>
  Boolean(state.todos.savingIds[id])

export default todosSlice.reducer

/* ---------------------------------------------------------------
   HOMEWORK 3: break it on purpose (tried, not guessed)

   1. Server stopped, then add a todo.
      addTodo/pending fires and the button switches to "Saving", but
      only for a moment you can barely see: the connection is refused
      instantly. axios fails with a Network Error (no error.response at
      all, which is how I tell this case apart), addTodo/rejected fires
      with my rejectWithValue message: "That did not save: could not
      reach the server. Is `npm run server` running?". The button comes
      back, nothing is added to the list. The app keeps working; it
      just does not save.

   2. Server back on, delete a todo that I had already removed from
      db.json by hand.
      json-server answers DELETE /todos/:id with 404, axios throws,
      removeTodo/rejected fires and the message "Could not delete: that
      todo is not on the server any more." appears. The row stays on
      screen (the fulfilled case never ran) until I reload, when it
      disappears because fetchTodos gets the real list. Before I added
      the removeTodo.rejected case this failed completely silently: no
      message, the row just did not go away, only the devtools showed
      the rejected action.

   3. removeTodo's function returns nothing, then delete a row.
      The DELETE request succeeds and the todo is gone from db.json,
      and removeTodo/fulfilled fires — but its payload is `undefined`.
      The reducer filters `todo.id !== undefined`, which is true for
      every row, so nothing is removed from the screen. No error, no
      rejected action, the devtools say it was fulfilled. On reload the
      row vanishes.
      This is the most instructive one because nothing failed: the
      request worked and Redux did exactly what it was told. The store
      and the server now disagree, and nothing anywhere complains. It
      shows that the return value IS the contract between the thunk and
      the reducer — `fulfilled` only means "the promise resolved", not
      "the reducer got what it needed".
   --------------------------------------------------------------- */
