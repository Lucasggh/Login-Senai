import pool from "../../index.js";
const create = async (user) => {
  const { name, email, password } = user;
  const queryResult = await pool.query(
    "INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING *",
    [name, email, password],
  );
  return queryResult.rows[0];
};
const findByEmail = async (user) => {
  const { email } = user;
  const queryResult = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return queryResult.rows[0];
};

export { findByEmail, create };
