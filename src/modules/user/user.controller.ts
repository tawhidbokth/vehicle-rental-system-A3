import { Request, Response } from 'express';
import { userservices } from './user.services';

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userservices.createUser(req.body);

    res.send({
      success: true,
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      succces: false,
      message: err.message,
    });
  }
};

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userservices.getUser();

    res.status(200).json({
      success: true,
      message: 'user succsesfully reseved',
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

export const userController = {
  createUser,
  getUser,
  // getSingleuser,
  // getUpdateuser,
  // getDeleteuser,
};
