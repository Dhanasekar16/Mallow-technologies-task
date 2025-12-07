import React from 'react'
import Confirm from './Confirm'

export default function UserTable({ users, onEdit, onDelete }) {
  return (
    <div className='w-full overflow-auto'>
      <table className='usersTable'>
        <thead><tr><th></th><th>Email</th><th>First Name</th><th>Last Name</th><th>Action</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td><img src={u.avatar} alt='' className='avatar' /></td>
              <td>{u.email}</td>
              <td>{u.first_name}</td>
              <td>{u.last_name}</td>
              <td className='flex items-center gap-3'>
                <button className='btn cursor-pointer' onClick={() => onEdit(u)}>Edit</button>
                <Confirm onConfirm={() => onDelete(u.id)}>
                  {open => (
                    <button
                      className="btn danger cursor-pointer"
                      onClick={open}
                    >
                      Delete
                    </button>
                  )}
                </Confirm>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
