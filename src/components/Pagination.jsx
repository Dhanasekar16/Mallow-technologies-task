import React from 'react'
export default function Pagination({ page, setPage, totalPages }){
  const arr = Array.from({length: totalPages}, (_,i)=>i+1)
  return (
    <div className='pagination'>
      <button className='border border-gray-200 px-2 py-0 bg-white cursor-pointer' onClick={()=>setPage(p=>Math.max(1,p-1))}>&lt;</button>
      {arr.map(p=> <button key={p} onClick={()=>setPage(p)} className={`bg-white px-2 py-0 text-sm cursor-pointer ${p===page?'active':''}`}>{p}</button>)}
      <button className='border border-gray-200 px-2 py-0 bg-white cursor-pointer' onClick={()=>setPage(p=>Math.min(totalPages,p+1))}>&gt;</button>
    </div>
  )
}
