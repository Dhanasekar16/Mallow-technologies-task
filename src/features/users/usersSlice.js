import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/api'

// Fetch pages 1 & 2 and combine (ReqRes is sample)
export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const [p1, p2] = await Promise.all([api.get('/users?page=1'), api.get('/users?page=2')])
  return [...(p1.data.data || []), ...(p2.data.data || [])]
})

export const createUser = createAsyncThunk('users/create', async (payload) => {
  const res = await api.post('/users', payload)
  // ReqRes returns id / createdAt; it's not persisted so we merge client data
  return { ...payload, id: res.data.id || Date.now().toString(), createdAt: res.data.createdAt }
})

export const updateUser = createAsyncThunk('users/update', async ({ id, data }) => {
  const res = await api.put(`/users/${id}`, data)
  return { id, data: { ...data, updatedAt: res.data.updatedAt } }
})

export const deleteUser = createAsyncThunk('users/delete', async (id) => {
  await api.delete(`/users/${id}`)
  return id
})

const slice = createSlice({
  name: 'users',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchUsers.pending, (s)=>{ s.loading = true; s.error = null })
    b.addCase(fetchUsers.fulfilled, (s, a)=>{ s.loading = false; s.list = a.payload })
    b.addCase(fetchUsers.rejected, (s, a)=>{ s.loading = false; s.error = a.error })
    b.addCase(createUser.fulfilled, (s, a)=>{ s.list.unshift(a.payload) })
    b.addCase(updateUser.fulfilled, (s, a)=>{ s.list = s.list.map(u=> u.id===a.payload.id ? { ...u, ...a.payload.data } : u) })
    b.addCase(deleteUser.fulfilled, (s, a)=>{ s.list = s.list.filter(u=> u.id !== a.payload) })
  }
})

export default slice.reducer
