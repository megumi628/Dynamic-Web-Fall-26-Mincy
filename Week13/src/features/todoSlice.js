/*
 * WHERE THE STATE WENT 
 *
 * If I started over, I'd use useReducer (plus Context if prop drilling got
 * annoying). It's one list, a couple of components read it, and there are
 * only four kinds of changes. A reducer still keeps every update in one
 * place, and I wouldn't have to set up Redux. I'd switch to Redux Toolkit
 * once the app got bigger: several unrelated pieces of state, lots of
 * far-apart components sharing data, server caching, or a team that needs
 * devtools to see which action broke something.
 *
 * AWAIT COUNT: 5. App.jsx has 1 (fetchTodos), TodoCreate.jsx has 1
 * (createTodo), and TodoItem.jsx has 3 (deleteTodo, updateTodo, patchTodo).
 * All five call the server from inside a component, and only the one in
 * App has a try/catch.
 *
 * SERVER OFF, CLICK DELETE: nothing happens on screen. The request fails,
 * so dispatch never runs and the todo stays put. At least the UI isn't
 * showing something false, but the user gets no message. The only sign is
 * an "Uncaught (in promise)" error in the console. Add, edit and tick fail
 * the same way. It should keep the row and show something like "Couldn't
 * delete. Is the server running?" Ideally the store would handle that
 * error in one place, so I don't have to copy try/catch into every
 * component.
 */
import {createSlice} from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todos',

  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },

  reducers: {
    // the server answered, replace the list with what was sent back
    todosLoaded(state, action) {
      // older records on the server may not have `done` yet, default it
      state.items = action.payload.map((todo) => ({done: false, ...todo}))
      state.isLoading = false
      state.error = null
    },
    loadingFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },
    // the payload is the todo the SERVER sent back, with its ID already on it
    // We are not inventing IDs on this side
    todoAdded(state, action) {
      state.items.push({done: false, ...action.payload})
    },
    todoRemoved(state, action) {
      const id = action.payload
      state.items = state.items.filter((todo) => todo.id !== id)
    },
    // used for BOTH edit (title) and toggle (done): the payload is whatever
    // record the server sent back, so copy every field it has
    todoUpdated(state, action) {
      const updated = action.payload
      const todo = state.items.find((item) => item.id === updated.id)

      if (todo) {
        //immer again, change the one we found and leave the rest alone
        Object.assign(todo, updated)
      }
    },
  },
})

// export all actions to store for export
export const {todosLoaded, loadingFailed, todoAdded, todoRemoved, todoUpdated} =
  todoSlice.actions

// define selectors here instead of on the fly in the component
// NOTE that state is the whole store state once we are out of the slice
export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectError = (state) => state.todos.error
export const selectTodoCount = (state) => state.todos.items.length
// a row reads ITS OWN todo, so ticking one only re-renders that row
export const selectTodoById = (state, id) =>
  state.todos.items.find((todo) => todo.id === id)
// the count is NOT state: it is derived from items every time we ask
export const selectTodosLeft = (state) =>
  state.todos.items.filter((todo) => !todo.done).length

export default todoSlice.reducer
