import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
export const fetchUsersAsync = createAsyncThunk('users/fetch', async ()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return await res.json()
})
const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle' },
  reducers: {
    addUser(state, action){
      state.items.unshift(action.payload)
    },
    updateUser(state, action){
      const idx = state.items.findIndex(u => u.id === action.payload.id)
      if(idx !== -1) state.items[idx] = action.payload
    },
    deleteUser(state, action){
      state.items = state.items.filter(u => u.id !== action.payload)
    }
  },
  extraReducers: (builder)=>{
    builder.addCase(fetchUsersAsync.pending, (state)=>{ state.status='loading' })
    builder.addCase(fetchUsersAsync.fulfilled, (state, action)=>{ state.status='succeeded'; state.items = action.payload })
    builder.addCase(fetchUsersAsync.rejected, (state)=>{ state.status='failed' })
  }
})
export const { addUser, updateUser, deleteUser } = usersSlice.actions
export default usersSlice.reducer
