const { DataSource } = require('typeorm');
require('reflect-metadata');
require('dotenv').config();

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        rejectUnauthorized: false, // Required for Supabase
    },
    // Auto create/update tables from models.
    // After the first successful run, switch this back to false.
    synchronize: false,
    logging: true,
    entities: [__dirname + '/../models/*.js'],
});

module.exports = { AppDataSource };
