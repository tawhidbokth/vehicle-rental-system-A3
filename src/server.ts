import { Request, Response } from 'express';
import config from './config';
import initDB from './config/db';
import { userRoutes } from './modules/user/user.routes';

const express = require('express');
const app = express();
const port = config.port;
// parser
app.use(express.json());

initDB();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// user routes
app.use('/users', userRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
