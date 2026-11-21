import {createSlice} from '@reduxjs/toolkit'
import {addArt} from './artSlice'

const formSlice = createSlice({
  name: 'form',

  initialState: {
    name: '',
    price: 0,
  },

  reducers: {
    // assumption ever reducer makes :
    // whatever we want to change the value TO is arriving as action.payload
    changeName(state, action) {
      state.name = action.payload
    },

    changePrice(state, action) {
      state.price = action.payload
    },
  },

  // The form also listens for addArt (from the art slice) and clears itself.
  // That way adding a piece is ONE action in the devtools, not addArt
  // followed by extra "tidy up" dispatches from the component.
  extraReducers(builder) {
    builder.addCase(addArt, (state) => {
      state.name = ''
      state.price = 0
    })
  },
})

export const {changeName, changePrice} = formSlice.actions

export const formReducer = formSlice.reducer
