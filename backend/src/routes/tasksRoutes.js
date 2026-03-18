const express = require('express');

const {
    listTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
} = require('../controllers/tasksController');

const router = express.Router();

router.get('/', listTasks);
router.get('/:id', getTask);
router.post('/add', createTask);
router.patch('/edit/:id', updateTask);
router.delete('/delete/:id', deleteTask);

module.exports = router;
