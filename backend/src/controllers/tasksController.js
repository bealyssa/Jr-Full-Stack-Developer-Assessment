const catchAsync = require('../utils/catchAsync');
const tasksService = require('../services/tasksService');

const listTasks = catchAsync(async (req, res) => {
    const { search, status } = req.query;
    const tasks = await tasksService.listTasks({ search, status });
    res.json(tasks);
});

const getTask = catchAsync(async (req, res) => {
    const { id } = req.params;
    const task = await tasksService.getTaskById(id);
    res.json(task);
});

const createTask = catchAsync(async (req, res) => {
    const { title, description } = req.body;
    const task = await tasksService.createTask({ title, description });
    res.status(201).json(task);
});

const updateTask = catchAsync(async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body;

    const task = await tasksService.updateTask(id, { title, description, isCompleted });
    res.json(task);
});

const deleteTask = catchAsync(async (req, res) => {
    const { id } = req.params;
    const result = await tasksService.deleteTask(id);
    res.json(result);
});

module.exports = {
    listTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};
