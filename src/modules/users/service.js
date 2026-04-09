import { db } from '../database.js'
/* GET */
export async function getAllUsers() {
    const rows = await db.query('SELECT * FROM tbUsers ORDER BY lastname')
    return rows;
}

export async function getFullUserById({ params }) {
    const rows = await db.query('SELECT * FROM tbUsers WHERE id = ?', [params.id])
    return rows;
}

export async function getNameById({ params }) {
    const rows = await db.query('SELECT firstname, lastname FROM tbUsers WHERE id = ?', [params.id])
    return rows;
}

