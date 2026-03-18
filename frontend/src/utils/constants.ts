export const TASK_STATUS_OPTIONS = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'To Do' },
    { value: 'inactive', label: 'Done' },
] as const

export const EMPTY_STATE_MESSAGE = 'No tasks yet. Create one to get started! ✨'

export const TOAST_MESSAGES = {
    taskCreated: 'Task created successfully',
    taskUpdated: 'Task updated successfully',
    taskDeleted: 'Task deleted successfully',
    taskCompleted: 'Task marked as completed',
    taskIncomplete: 'Task marked as incomplete',
    tasksReloaded: 'Tasks reloaded successfully',
    couldNotCreateTask: 'Could not add task',
    couldNotUpdateTask: 'Could not save changes',
    couldNotDeleteTask: 'Could not delete task',
    couldNotLoadTasks: 'Could not load tasks',
} as const
