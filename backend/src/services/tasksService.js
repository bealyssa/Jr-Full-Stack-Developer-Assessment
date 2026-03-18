const { AppDataSource } = require('../config/dataSource');
const { BadRequestError, NotFoundError } = require('../exceptions');

const taskRepo = AppDataSource.getRepository('Task');

function parseId(id) {
    const v = String(id || '').trim();
    if (!/^[0-9]+$/.test(v)) throw new BadRequestError('Invalid task id');
    return v;
}

function normalizeStatus(status) {
    if (!status) return 'all';
    const v = String(status).toLowerCase();
    if (v === 'all' || v === 'active' || v === 'inactive') return v;
    throw new BadRequestError('Invalid status. Use all|active|inactive');
}

async function listTasks({ search, status }) {
    const normalizedStatus = normalizeStatus(status);
    const qb = taskRepo.createQueryBuilder('t');

    if (search) {
        qb.where('t.title ILIKE :search', { search: `%${search}%` });
    }

    if (normalizedStatus !== 'all') {
        const isCompleted = normalizedStatus === 'inactive';
        const clause = 't.is_completed = :isCompleted';

        if (qb.expressionMap.wheres.length) {
            qb.andWhere(clause, { isCompleted });
        } else {
            qb.where(clause, { isCompleted });
        }
    }

    qb.orderBy('t.created_at', 'DESC');

    const rows = await qb.getMany();
    return rows;
}

async function getTaskById(id) {
    const taskId = parseId(id);
    const task = await taskRepo.findOne({ where: { id: taskId } });
    if (!task) throw new NotFoundError('Task not found');
    return task;
}

async function createTask({ title, description }) {
    const trimmedTitle = String(title || '').trim();
    if (!trimmedTitle) throw new BadRequestError('Title is required');

    const task = taskRepo.create({
        title: trimmedTitle,
        description: description ? String(description) : null,
        isCompleted: false,
        completedAt: null,
    });

    return taskRepo.save(task);
}

async function updateTask(id, patch) {
    const task = await getTaskById(id);

    if (patch.title !== undefined) {
        const trimmedTitle = String(patch.title || '').trim();
        if (!trimmedTitle) throw new BadRequestError('Title cannot be empty');
        task.title = trimmedTitle;
    }

    if (patch.description !== undefined) {
        task.description = patch.description === null ? null : String(patch.description);
    }

    if (patch.isCompleted !== undefined) {
        const next = Boolean(patch.isCompleted);
        task.isCompleted = next;
        task.completedAt = next ? new Date() : null;
    }

    return taskRepo.save(task);
}

async function deleteTask(id) {
    const task = await getTaskById(id);
    await taskRepo.remove(task);
    return { message: 'Task deleted' };
}

module.exports = {
    listTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
};
