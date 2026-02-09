import { pool } from '../../config/db';
import bcrypt from 'bcryptjs';

const createUser = async (payload: Record<string, unknown>) => {
  const { name, email, password, phone, role } = payload;

  const hashdPass = await bcrypt.hash(password as string, 10);

  const result = await pool.query(
    `INSERT INTO users(name, email, password, phone, role) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [name, email, hashdPass, phone, role],
  );
  return result;
};

const getUser = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

const getSingleuser = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};



const getUpdateuser = async (name: string, email: string, id: string, role: string, phone: string, ) => {
  const result = await pool.query(
    `UPDATE users SET name=$1, email=$2, role=$3, phone=$4 WHERE id=$5 RETURNING * `,
    [name, email, role, phone, id],
  );
  return result;
};

const getDeleteuser = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id],
  );
  return result;
};







export const userservices = {
createUser,
getUser,
getSingleuser,
getUpdateuser,
getDeleteuser,
};
