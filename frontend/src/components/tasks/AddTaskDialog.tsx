import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '../ui/dialog'

interface AddTaskDialogProps {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    title: string
    onTitleChange: (value: string) => void
    description: string
    onDescriptionChange: (value: string) => void
    onSubmit: (e: React.FormEvent) => void
    error: string | null
}

export const AddTaskDialog: React.FC<AddTaskDialogProps> = ({
    isOpen,
    onOpenChange,
    title,
    onTitleChange,
    description,
    onDescriptionChange,
    onSubmit,
    error,
}) => {
    return (
        <div className="mb-8 flex justify-end">
            <Dialog open={isOpen} onOpenChange={onOpenChange}>
                <DialogTrigger asChild>
                    <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white border border-slate-700 cursor-pointer hover:shadow-lg hover:from-slate-800 hover:to-slate-900 font-semibold text-sm transition-all">
                        + Add Task
                    </button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add a New Task</DialogTitle>
                    </DialogHeader>
                    <form className="grid gap-4" onSubmit={onSubmit}>
                        <label className="grid gap-2">
                            <span className="text-sm font-semibold text-slate-700">Title</span>
                            <input
                                className="px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 transition-colors"
                                value={title}
                                onChange={(e) => onTitleChange(e.target.value)}
                                placeholder="e.g. Buy groceries"
                                required
                            />
                        </label>
                        <label className="grid gap-2">
                            <span className="text-sm font-semibold text-slate-700">Notes (optional)</span>
                            <textarea
                                className="px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 transition-colors resize-none"
                                value={description}
                                onChange={(e) => onDescriptionChange(e.target.value)}
                                placeholder="Add some details..."
                                rows={3}
                            />
                        </label>
                        {error ? <p className="m-0 text-red-600 font-medium text-sm">{error}</p> : null}
                        <div className="flex items-center gap-3 justify-end pt-2">
                            <DialogClose asChild>
                                <button className="px-4 py-2.5 rounded-xl border-2 border-slate-200 text-slate-900 bg-white cursor-pointer hover:bg-slate-50 font-semibold text-sm transition-all" type="button">
                                    Cancel
                                </button>
                            </DialogClose>
                            <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white border border-slate-700 cursor-pointer hover:shadow-lg hover:from-slate-800 hover:to-slate-900 font-semibold text-sm transition-all" type="submit">
                                Create Task
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
