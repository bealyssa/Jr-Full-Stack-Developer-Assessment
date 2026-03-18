import React from 'react'
import type { Task, TaskStatus } from '../../types'
import { TaskCard } from './TaskCard'

interface TaskListProps {
    tasks: Task[]
    loading: boolean
    search: string
    onSearchChange: (value: string) => void
    status: TaskStatus
    onStatusChange: (status: TaskStatus) => void
    editingId: string | null
    editingTitle: string
    editingDescription: string
    onEditingTitleChange: (value: string) => void
    onEditingDescriptionChange: (value: string) => void
    onTaskToggle: (task: Task) => void
    onEditingTitleSet: (title: string) => void
    onEditingDescriptionSet: (description: string) => void
    onStartEdit: (task: Task) => void
    onCancelEdit: () => void
    onSaveEdit: (id: string) => void
    onDelete: (id: string) => void
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    loading,
    search,
    onSearchChange,
    status,
    onStatusChange,
    editingId,
    editingTitle,
    editingDescription,
    onEditingTitleChange,
    onEditingDescriptionChange,
    onTaskToggle,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
    onDelete,
}) => {
    return (
        <section className="p-6 border-2 border-slate-200 rounded-2xl bg-white shadow-sm">
            <div className="flex justify-between gap-4 items-center mb-6 flex-col sm:flex-row">
                <h2 className="m-0 text-2xl font-bold text-slate-900">Your Tasks</h2>
                <div className="flex gap-3 items-center w-full sm:w-auto">
                    <input
                        className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 transition-colors sm:flex-none sm:w-auto"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search tasks..."
                    />
                    <select
                        className="px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 transition-colors"
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
                    >
                        <option value="all">All</option>
                        <option value="active">To Do</option>
                        <option value="inactive">Done</option>
                    </select>
                </div>
            </div>

            {loading ? <p className="text-slate-500 text-sm font-medium">Loading tasks...</p> : null}
            {!loading && tasks.length === 0 ? <p className="text-slate-400 text-sm font-medium text-center py-8">No tasks yet. Create one to get started! ✨</p> : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                {tasks.map((t) => {
                    const isEditing = editingId === t.id

                    return (
                        <TaskCard
                            key={t.id}
                            task={t}
                            isEditing={isEditing}
                            editingTitle={editingTitle}
                            editingDescription={editingDescription}
                            onEditingTitleChange={onEditingTitleChange}
                            onEditingDescriptionChange={onEditingDescriptionChange}
                            onToggle={() => void onTaskToggle(t)}
                            onSave={() => void onSaveEdit(t.id)}
                            onCancel={onCancelEdit}
                            onEdit={() => onStartEdit(t)}
                            onDelete={() => void onDelete(t.id)}
                        />
                    )
                })}
            </div>
        </section>
    )
}
