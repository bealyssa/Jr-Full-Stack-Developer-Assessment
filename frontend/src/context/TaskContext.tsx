import React, { createContext, useContext } from 'react'
import type { Task, TaskStatus } from '../types'

export interface TaskContextType {
    tasks: Task[]
    loading: boolean
    error: string | null
    search: string
    setSearch: (search: string) => void
    status: TaskStatus
    setStatus: (status: TaskStatus) => void
    createTask: (input: { title: string; description?: string }) => Promise<Task>
    toggleTask: (task: Task) => Promise<Task>
    updateTask: (id: string, patch: Partial<Task>) => Promise<Task>
    deleteTask: (id: string) => Promise<void>
    refresh: () => Promise<void>
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined)

export const useTaskContext = () => {
    const context = useContext(TaskContext)
    if (!context) {
        throw new Error('useTaskContext must be used within TaskProvider')
    }
    return context
}
