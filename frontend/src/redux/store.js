import { configureStore, createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',  
  initialState: {
    name: 'veer',
  },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload
    },
  },
})


export const { setName } = userSlice.actions


let store = configureStore({
  reducer: {
    user: userSlice.reducer,
  },
})

export default store
