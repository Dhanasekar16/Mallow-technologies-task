import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers, createUser, deleteUser, updateUser } from '../features/users/usersSlice'
import { MdOutlineSearch } from 'react-icons/md'
import { ImTable } from 'react-icons/im'
import { LuTableOfContents } from 'react-icons/lu'
import UserCardGrid from '../components/UserCardGrid'
import UserModal from '../components/UserModal'
import Header from '../components/Header'
import Loader from '../components/Loading'
import Pagination from '../components/Pagination'
import UserTable from '../components/UserTable'


export default function UsersPage() {
  const dispatch = useDispatch()
  const { list, loading } = useSelector(s => s.users)
  const [view, setView] = useState('table')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 5
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  useEffect(() => { dispatch(fetchUsers()) }, [dispatch])

  const filtered = list.filter(u => (`${u.first_name || ''} ${u.last_name || ''}`).toLowerCase().includes(query.toLowerCase()))
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className=''>
      <Header />
      {
        loading ? <Loader /> : (
          <div className='p-6 lg:p-16'>
            <div className='bg-white'>
              <header className='md:flex justify-between items-center gap-2.5 p-4 lg:p-8 pb-4'>
                <h2 className='text-2xl font-medium'>Users</h2>
                <div className='flex items-center gap-2 mt-2.5 md:mt-0'>
                  <div className='flex items-center'>
                    <input className='border border-gray-300 py-0.5 px-3 w-32 md:w-44 focus:outline-0' placeholder='input search text' value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} />
                    <span className='border-l-0 border border-gray-300 w-[38px] h-[30px] flex justify-center items-center'>
                      <MdOutlineSearch size={22} className=' text-gray-500' /></span>
                  </div>
                  <button type="primary" className='h-[30px] bg-[#0693fd] text-white px-3 rounded-sm cursor-pointer' onClick={() => { setEditing(null); setModalOpen(true) }}>Create User</button>
                </div>
              </header>
              <div className='mt-3 flex items-center px-4 md:px-8'>
                <button onClick={() => setView('table')} className={`px-2.5 py-0.5 flex items-center gap-1 cursor-pointer ${view === 'table' ? 'border border-[#0693fd] text-[#0693fd]' : 'border border-r-0 border-gray-400'}`}><ImTable size={14} />Table</button>
                <button onClick={() => setView('card')} className={`px-2.5 py-0.5 flex items-center gap-1 cursor-pointer ${view === 'card' ? 'border border-[#0693fd] text-[#0693fd]' : 'border border-l-0 border-gray-400'}`}><LuTableOfContents size={14} className='rotate-180' />Card</button>
              </div>
              {view === 'table' ? (
                <UserTable users={pageItems} onEdit={(u) => { setEditing(u); setModalOpen(true) }} onDelete={(id) => dispatch(deleteUser(id))} />
              ) : (
                <UserCardGrid users={pageItems} onEdit={(u) => { setEditing(u); setModalOpen(true) }} onDelete={(id) => dispatch(deleteUser(id))} />
              )}

              {modalOpen && <UserModal
                open={modalOpen}
                editing={editing}
                onClose={() => {
                  setModalOpen(false);
                  setEditing(null); // clear edit mode on close
                }}
                onCreate={(data) =>
                  dispatch(createUser(data))
                    .unwrap()
                    .then(() => {
                      setModalOpen(false);
                      setEditing(null);
                    })
                }
                onUpdate={(id, data) =>
                  dispatch(updateUser({ id, data }))
                    .unwrap()
                    .then(() => {
                      setModalOpen(false);
                      setEditing(null);
                    })
                }
              />
              }
            </div>
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          </div>
        )
      }

    </div>
  )
}
