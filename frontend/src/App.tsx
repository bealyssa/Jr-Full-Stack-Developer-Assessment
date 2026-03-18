import { useState } from 'react'
import { Toaster } from 'sonner'
import { useTasks, useEditingState } from './hooks'
import type { Task } from './types'
import { TaskHeader, TaskSummary, AddTaskDialog, TaskList } from './components/tasks'

function App() {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const { tasks, loading, error, search, setSearch, status, setStatus, refresh, createTask, toggleTask, updateTask, deleteTask } = useTasks()
  const { editingId, editingTitle, editingDescription, setEditingTitle, setEditingDescription, startEdit, cancelEdit } = useEditingState()

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createTask({ title, description })
      setTitle('')
      setDescription('')
      setIsAddTaskOpen(false)
    } catch {
      // Error is handled in the hook
    }
  }

  const handleToggleTask = async (task: Task) => {
    try {
      await toggleTask(task)
    } catch {
      // Error is handled in the hook
    }
  }

  const handleStartEdit = (task: Task) => {
    startEdit(task.id, task.title, task.description ?? '')
  }

  const handleSaveEdit = async (id: string) => {
    try {
      await updateTask(id, {
        title: editingTitle,
        description: editingDescription.length ? editingDescription : null,
      })
      cancelEdit()
    } catch {
      // Error is handled in the hook
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      await deleteTask(id)
      if (editingId === id) cancelEdit()
    } catch {
      // Error is handled in the hook
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 px-4 mt-6">
      <div className="max-w-2xl mx-auto">
        <TaskHeader onRefresh={refresh} loading={loading} />

        <TaskSummary tasks={tasks} />

        <AddTaskDialog
          isOpen={isAddTaskOpen}
          onOpenChange={setIsAddTaskOpen}
          title={title}
          onTitleChange={setTitle}
          description={description}
          onDescriptionChange={setDescription}
          onSubmit={handleCreateTask}
          error={error}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          editingId={editingId}
          editingTitle={editingTitle}
          editingDescription={editingDescription}
          onEditingTitleChange={setEditingTitle}
          onEditingDescriptionChange={setEditingDescription}
          onTaskToggle={handleToggleTask}
          onEditingTitleSet={setEditingTitle}
          onEditingDescriptionSet={setEditingDescription}
          onStartEdit={handleStartEdit}
          onCancelEdit={cancelEdit}
          onSaveEdit={handleSaveEdit}
          onDelete={handleDeleteTask}
        />
      </div>
      <Toaster richColors position="bottom-center" />
    </div>
  )
}

export default App



