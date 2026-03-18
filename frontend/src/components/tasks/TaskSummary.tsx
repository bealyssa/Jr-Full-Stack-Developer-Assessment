import React from 'react'
import type { Task } from '../../types'

interface TaskSummaryProps {
    tasks: Task[]
}

export const TaskSummary: React.FC<TaskSummaryProps> = ({ tasks }) => {
    const totalTasks = tasks.length
    const toDoTasks = tasks.filter(t => !t.isCompleted).length
    const completedTasks = tasks.filter(t => t.isCompleted).length

    return (
        <section className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-6 border-2 border-slate-200 rounded-2xl bg-gradient-to-br from-slate-50 to-white text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-slate-900 mb-2">{totalTasks}</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Tasks</div>
            </div>
            <div className="p-6 border-2 border-blue-200 rounded-2xl bg-gradient-to-br from-blue-50 to-white text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-blue-700 mb-2">{toDoTasks}</div>
                <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide">To Do</div>
            </div>
            <div className="p-6 border-2 border-green-200 rounded-2xl bg-gradient-to-br from-green-50 to-white text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-green-700 mb-2">{completedTasks}</div>
                <div className="text-xs font-semibold text-green-600 uppercase tracking-wide">Completed</div>
            </div>
        </section>
    )
}
