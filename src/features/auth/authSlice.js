import { createSlice } from '@reduxjs/toolkit'
const token = localStorage.getItem('token')
const slice = createSlice({
  name: 'auth',
  initialState: { token: token || null },
  reducers: {
    setToken(state, action){
      state.token = action.payload
      localStorage.setItem('token', action.payload)
    },
    clearToken(state){
      state.token = null
      localStorage.removeItem('token')
    },
    logout(state) {
      state.token = null;
      state.user = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
})


export const { setToken, clearToken, logout } = slice.actions
export default slice.reducer
