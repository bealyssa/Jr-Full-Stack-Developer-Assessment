import React from 'react'

interface TaskHeaderProps {
    onRefresh: () => void
    loading: boolean
}

export const TaskHeader: React.FC<TaskHeaderProps> = ({ onRefresh, loading }) => {
    return (
        <header className="flex justify-between gap-4 items-start pb-6 border-b-2 border-slate-100 mb-8">
            <div>
                <h1 className="m-0 text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">My Tasks</h1>
                <p className="mt-2 text-slate-500 text-sm">Stay organized & productive</p>
            </div>
            <button
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white border border-slate-700 cursor-pointer hover:shadow-lg hover:from-slate-800 hover:to-slate-900 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-sm transition-all"
                onClick={onRefresh}
                disabled={loading}
            >
                {loading ? 'Loading...' : 'Reload'}
            </button>
        </header>
    )
}
