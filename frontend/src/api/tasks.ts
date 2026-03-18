import type { Task, TaskId, TaskStatus, ListTasksParams, UpdateTaskInput } from '../types'

type ApiErrorBody = {
    message?: string
    error?: string
}

async function readErrorMessage(res: Response): Promise<string> {
    try {
        const body = (await res.json()) as ApiErrorBody
        return body.message || body.error || res.statusText
    } catch {
        return res.statusText
    }
}

async function request<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
    const res = await fetch(input, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            ...(init?.headers || {}),
        },
    })

    if (!res.ok) {
        const msg = await readErrorMessage(res)
        throw new Error(msg || `Request failed (${res.status})`)
    }

    return (await res.json()) as T
}

export async function listTasks(params: ListTasksParams): Promise<Task[]> {
    const qs = new URLSearchParams()
    if (params.search) qs.set('search', params.search)
    if (params.status) qs.set('status', params.status)

    const url = qs.toString() ? `/tasks?${qs.toString()}` : '/tasks'
    return request<Task[]>(url)
}

export async function createTask(input: { title: string; description?: string }): Promise<Task> {
    return request<Task>('/tasks/add', {
        method: 'POST',
        body: JSON.stringify({
            title: input.title,
            description: input.description ?? null,
        }),
    })
}

export async function updateTask(id: TaskId, patch: UpdateTaskInput): Promise<Task> {
    return request<Task>(`/tasks/edit/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
    })
}

export async function deleteTask(id: TaskId): Promise<{ message: string }> {
    return request<{ message: string }>(`/tasks/delete/${encodeURIComponent(id)}`, {
        method: 'DELETE',
    })
}
