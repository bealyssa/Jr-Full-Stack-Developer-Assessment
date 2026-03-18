export type TaskId = string

export type Task = {
    id: TaskId
    title: string
    description: string | null
    isCompleted: boolean
    completedAt: string | null
    createdAt: string
    updatedAt: string
}

export type TaskStatus = 'all' | 'active' | 'inactive'

export type CreateTaskInput = {
    title: string
    description?: string
}

export type UpdateTaskInput = Partial<Pick<Task, 'title' | 'description' | 'isCompleted'>>

export type ListTasksParams = {
    search?: string
    status?: TaskStatus
}
