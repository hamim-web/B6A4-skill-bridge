import { Request, Response } from 'express';
import httpStatus from 'http-status-codes';

const notFound = (req: Request, res: Response) => {
  return res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'API Not Found!',
    error: {
      path: req.originalUrl,
      message: 'The requested path does not exist on the server.',
    },
  });
};

export default notFound;
