import { useEffect, useMemo, useState } from 'react'
import { createTask, deleteTask, listTasks, updateTask } from '../api/tasks'
import type { Task, TaskStatus, ListTasksParams, UpdateTaskInput } from '../types'
import { toast } from 'sonner'

interface UseTasksOptions {
    onError?: (error: string) => void
    onSuccess?: (message: string) => void
}

export const useTasks = (options: UseTasksOptions = {}) => {
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [search, setSearch] = useState('')
    const [status, setStatus] = useState<TaskStatus>('all')

    const query = useMemo(() => ({ search: search.trim(), status }), [search, status])

    const refresh = async () => {
        setLoading(true)
        setError(null)
        try {
            const rows = await listTasks(query)
            setTasks(rows)
            toast.success('Tasks reloaded successfully')
        } catch (e) {
            const errorMsg = e instanceof Error ? e.message : 'Could not load tasks'
            setError(errorMsg)
            toast.error(errorMsg)
            options.onError?.(errorMsg)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        void refresh()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query.search, query.status])

    const handleCreateTask = async (input: { title: string; description?: string }) => {
        setError(null)
        try {
            const created = await createTask(input)
            setTasks((prev) => [created, ...prev])
            toast.success('Task created successfully')
            options.onSuccess?.('Task created successfully')
            return created
        } catch (e) {
            const errorMsg = e instanceof Error ? e.message : 'Could not add task'
            setError(errorMsg)
            toast.error(errorMsg)
            options.onError?.(errorMsg)
            throw e
        }
    }

    const handleToggleTask = async (task: Task) => {
        setError(null)
        try {
            const updated = await updateTask(task.id, { isCompleted: !task.isCompleted })
            setTasks((prev) => prev.map((x) => (x.id === task.id ? updated : x)))
            toast.success(updated.isCompleted ? 'Task marked as completed' : 'Task marked as incomplete')
            options.onSuccess?.(updated.isCompleted ? 'Task marked as completed' : 'Task marked as incomplete')
            return updated
        } catch (e) {
            const errorMsg = e instanceof Error ? e.message : 'Could not update task'
            setError(errorMsg)
            toast.error(errorMsg)
            options.onError?.(errorMsg)
            throw e
        }
    }

    const handleUpdateTask = async (id: string, patch: UpdateTaskInput) => {
        setError(null)
        try {
            const updated = await updateTask(id, patch)
            setTasks((prev) => prev.map((x) => (x.id === id ? updated : x)))
            toast.success('Task updated successfully')
            options.onSuccess?.('Task updated successfully')
            return updated
        } catch (e) {
            const errorMsg = e instanceof Error ? e.message : 'Could not save changes'
            setError(errorMsg)
            toast.error(errorMsg)
            options.onError?.(errorMsg)
            throw e
        }
    }

    const handleDeleteTask = async (id: string) => {
        setError(null)
        try {
            await deleteTask(id)
            setTasks((prev) => prev.filter((x) => x.id !== id))
            toast.success('Task deleted successfully')
            options.onSuccess?.('Task deleted successfully')
        } catch (e) {
            const errorMsg = e instanceof Error ? e.message : 'Could not delete task'
            setError(errorMsg)
            toast.error(errorMsg)
            options.onError?.(errorMsg)
            throw e
        }
    }

    return {
        tasks,
        loading,
        error,
        search,
        setSearch,
        status,
        setStatus,
        refresh,
        createTask: handleCreateTask,
        toggleTask: handleToggleTask,
        updateTask: handleUpdateTask,
        deleteTask: handleDeleteTask,
    }
}
