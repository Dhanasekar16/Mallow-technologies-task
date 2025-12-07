import { PiPencilLight } from 'react-icons/pi'
import { IoMdTrash } from 'react-icons/io'
import Confirm from './Confirm'
export default function UserCardGrid({ users, onEdit, onDelete }) {
  return (
    <div className='cardGrid p-8 md:p-4'>
      {users.map(u => (
        <div className='card' key={u.id}>
          <div className="overlay flex items-center justify-center gap-2">
            <button className='w-14 h-14 bg-[#8488e5] rounded-full flex items-center justify-center cursor-pointer' onClick={() => onEdit(u)}><PiPencilLight size={26} className='text-white' /></button>
            <Confirm onConfirm={() => onDelete(u.id)}>{open => <button className='w-14 h-14 bg-[#fc000a] rounded-full flex items-center justify-center cursor-pointer' onClick={open}><IoMdTrash size={26} className='text-white' /></button>}</Confirm>
          </div>
          <img src={u.avatar} className='avatarLarge' alt='' />
          <h3>{u.first_name} {u.last_name}</h3>
          <p className='muted'>{u.email}</p>

        </div>
      ))}
    </div>
  )
}
