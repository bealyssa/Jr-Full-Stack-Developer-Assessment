const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Task',
    tableName: 'tasks',
    columns: {
        id: {
            type: 'bigint',
            primary: true,
            generated: 'increment',
        },
        title: {
            type: 'varchar',
            length: 255,
            nullable: false,
        },
        description: {
            type: 'text',
            nullable: true,
        },
        isCompleted: {
            name: 'is_completed',
            type: 'boolean',
            default: false,
        },
        completedAt: {
            name: 'completed_at',
            type: 'timestamptz',
            nullable: true,
        },
        createdAt: {
            name: 'created_at',
            type: 'timestamptz',
            createDate: true,
            update: false,
        },
        updatedAt: {
            name: 'updated_at',
            type: 'timestamptz',
            updateDate: true,
        },
    },
});
