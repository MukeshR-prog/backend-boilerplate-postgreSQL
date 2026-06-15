import pool from "../config/db.js";

export const getAllUsersService = async () => {
    try {
        const result = await pool.query('SELECT * FROM users');
        return result.rows;
    } catch (err) {
        console.error(err);
        throw new Error(`Server error: ${err.message}`);
    }
};

export const createUserService = async (name, email) => {
    try {
        const result = await pool.query(
            'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
            [name, email]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error(`Server error: ${err.message}`);
    }
};

export const getUserByIdService = async (id) => {
    try {
        const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error(`Server error: ${err.message}`);
    }
};

export const updateUserService = async (id , name , email ) => {
    try {
        const result = await pool.query(
            'UPDATE users SET name = $2, email = $3 WHERE id = $1 RETURNING *',
            [id, name, email]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error(`Server error: ${err.message}`);
    }
};

export const deleteUserService = async (id) => {
    try {
        const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error(`Server error: ${err.message}`);
    }
};