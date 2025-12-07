import { Routes, Route } from 'react-router-dom'
import UsersPage from './pages/UsersPage'
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';

export default function App(){
  return (
    <Routes>
      <Route path='/login' element={<Login/>} />
      <Route path='/' element={<ProtectedRoute><UsersPage/></ProtectedRoute>} />
    </Routes>
  )
}
