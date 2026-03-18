const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const { AppDataSource } = require('./config/dataSource');
const errorHandler = require('./middleware/errorMiddleware');
const { NotFoundError } = require('./exceptions');

// Routes (next step: implement)
const tasksRoutes = require('./routes/tasksRoutes');

const app = express();

app.use(
    cors({
        origin: ['http://localhost:5173'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control', 'Pragma'],
    }),
);

app.use(express.json());
app.use(morgan('dev'));

AppDataSource.initialize()
    .then(async () => {
        // eslint-disable-next-line no-console
        console.log('Database Connected!');

        app.get('/', (_req, res) => {
            res.send('Task Backend Running');
        });

        app.get('/health', (_req, res) => {
            res.json({ ok: true });
        });

        app.use('/tasks', tasksRoutes);

        // Handle 404
        app.use((req, _res, next) => {
            next(new NotFoundError(`Can't find ${req.originalUrl} on this server!`));
        });

        // Global Error Handler
        app.use(errorHandler);

        const port = process.env.PORT || 4000;
        app.listen(port, '0.0.0.0', () => {
            // eslint-disable-next-line no-console
            console.log(`Server running at http://0.0.0.0:${port}`);
        });
    })
    .catch((err) => {
        // eslint-disable-next-line no-console
        console.error('DB Error', err);
        process.exit(1);
    });
