import { useState } from 'react'

export const useEditingState = () => {
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editingTitle, setEditingTitle] = useState('')
    const [editingDescription, setEditingDescription] = useState('')

    const startEdit = (id: string, title: string, description: string) => {
        setEditingId(id)
        setEditingTitle(title)
        setEditingDescription(description)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditingTitle('')
        setEditingDescription('')
    }

    return {
        editingId,
        editingTitle,
        editingDescription,
        setEditingTitle,
        setEditingDescription,
        startEdit,
        cancelEdit,
    }
}
