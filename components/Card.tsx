import React from 'react'

function Card({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg ">
            <h4 className="text-sm font-mono uppercase text-slate-800 mb-4 px-6 py-2 border-b border-gray-300/20">{title}</h4>
            <div className='p-6'>{children}</div>
        </div >
    )
}

export default Card