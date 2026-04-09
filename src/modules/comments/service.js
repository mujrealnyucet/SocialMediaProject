import { db } from '../database.js'

export async function getCommentsForPost({ params }) {
    const rows = await db.query('SELECT * FROM tbComments WHERE postid = ? ORDER BY createdtime', [params.id])
    return rows;
}

export async function createComment({ body, params, user }) {
  const rows = await db.query('INSERT INTO tbComments (postid, userid, text) VALUES (?, ?, ?)', [params.body, user.id, body.text]);
  return rows; 
}
