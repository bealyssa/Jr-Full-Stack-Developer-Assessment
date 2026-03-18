import React from 'react'
import type { Task } from '../../types'

interface TaskCardProps {
    task: Task
    isEditing: boolean
    editingTitle: string
    editingDescription: string
    onEditingTitleChange: (value: string) => void
    onEditingDescriptionChange: (value: string) => void
    onToggle: () => void
    onSave: () => void
    onCancel: () => void
    onEdit: () => void
    onDelete: () => void
}

export const TaskCard: React.FC<TaskCardProps> = ({
    task,
    isEditing,
    editingTitle,
    editingDescription,
    onEditingTitleChange,
    onEditingDescriptionChange,
    onToggle,
    onSave,
    onCancel,
    onEdit,
    onDelete,
}) => {
    return (
        <div className="flex flex-col gap-4 p-5 border-2 border-slate-200 rounded-2xl bg-gradient-to-br from-slate-50 to-white shadow-sm hover:shadow-lg hover:border-slate-300 transition-all">
            <div className="flex gap-3 items-start flex-1">
                <label className="pt-0.5 flex-shrink-0 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={task.isCompleted}
                        onChange={onToggle}
                        className="w-5 h-5 cursor-pointer accent-green-600"
                        aria-label={task.isCompleted ? 'Mark as active' : 'Mark as completed'}
                    />
                </label>

                <div className="grid gap-2 min-w-0 flex-1">
                    {isEditing ? (
                        <>
                            <input
                                className="px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold w-full focus:outline-none focus:border-slate-400"
                                value={editingTitle}
                                onChange={(e) => onEditingTitleChange(e.target.value)}
                                placeholder="Task title"
                            />
                            <textarea
                                className="px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-medium w-full focus:outline-none focus:border-slate-400 resize-none"
                                value={editingDescription}
                                onChange={(e) => onEditingDescriptionChange(e.target.value)}
                                placeholder="Task notes"
                                rows={2}
                            />
                        </>
                    ) : (
                        <>
                            <div className={task.isCompleted ? 'font-semibold text-slate-500 line-through text-sm' : 'font-semibold text-slate-900 text-sm'}>{task.title}</div>
                            {task.description ? <div className="text-slate-600 text-xs leading-relaxed">{task.description}</div> : null}
                        </>
                    )}
                </div>
            </div>

            <div className="flex gap-2 justify-end flex-wrap pt-2 border-t border-slate-100">
                {isEditing ? (
                    <>
                        <button className="px-4 py-2 rounded-lg bg-green-600 text-white cursor-pointer hover:bg-green-700 font-semibold text-xs transition-colors" onClick={onSave}>
                            Save
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-slate-300 text-slate-700 cursor-pointer hover:bg-slate-400 font-semibold text-xs transition-colors" onClick={onCancel}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button className="px-4 py-2 rounded-lg bg-slate-600 text-white cursor-pointer hover:bg-slate-700 font-semibold text-xs transition-colors" onClick={onEdit}>
                            Edit
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-red-500 text-white cursor-pointer hover:bg-red-600 font-semibold text-xs transition-colors" onClick={onDelete}>
                            Delete
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
