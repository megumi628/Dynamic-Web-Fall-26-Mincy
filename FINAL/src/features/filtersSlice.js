import {createSlice} from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',

  initialState: {
    status: 'all', // 'all' | 'active' (to try) | 'done' (visited)
    category: 'all', // 'all' or a cuisine name
    price: 'all', // 'all' | 'none' | '$' | '$$' | '$$$'
    search: '',
    sort: 'az', // 'az' | 'rating'
  },

  reducers: {
    setStatus: (state, action) => {
      state.status = action.payload
    },
    setCategory: (state, action) => {
      state.category = action.payload
    },
    setPrice: (state, action) => {
      state.price = action.payload
    },
    setSearch: (state, action) => {
      state.search = action.payload
    },
    setSort: (state, action) => {
      state.sort = action.payload
    },
  },
})

export const {setStatus, setCategory, setPrice, setSearch, setSort} =
  filtersSlice.actions

export default filtersSlice.reducer
