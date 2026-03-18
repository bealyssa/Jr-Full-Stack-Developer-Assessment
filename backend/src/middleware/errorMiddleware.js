const AppError = require('../exceptions/AppError');

const errorHandler = (err, _req, res, _next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        return sendErrorDev(err, res);
    }

    let error = { ...err };
    error.message = err.message;
    return sendErrorProd(error, res);
};

const sendErrorDev = (err, res) => {
    // eslint-disable-next-line no-console
    console.error('ERROR ', err);
    res.status(err.statusCode).json({
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack,
    });
};

const sendErrorProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    } else {
        // eslint-disable-next-line no-console
        console.error('ERROR', err);
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong!',
        });
    }
};

module.exports = errorHandler;
