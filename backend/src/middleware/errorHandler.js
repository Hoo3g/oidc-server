import AppError from '../core/AppError.js';

export default function errorHandler(err, req, res, next) {
  console.error(err);
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
  } else {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
