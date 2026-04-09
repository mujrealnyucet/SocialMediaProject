import { db } from '../database.js'

export async function toggleLikeForPost({ params, user }) {
    console.log("user id:", user.id);
    const rows = await db.query('SELECT * FROM tbLikes WHERE postid = ? AND userid = ?', [params.id, user.id])

    if (rows.length === 0) {
        console.log("Adding like") // debugging
        await db.query("INSERT INTO tbLikes (postid, userid) VALUES (?, ?)",[params.id, user.id]);
        return {liked: true} // debugging
    } else {
        console.log("Removing like") // debugging

        await db.query("DELETE FROM tbLikes WHERE postid = ? AND userid = ?", [params.id, user.id]);
        return {liked: false} // debugging
    }
}

export async function getUsersWhoLikedPost({ params }) {
    const rows = await db.query(`
        SELECT u.firstname, u.lastname, u.id  
        FROM tbLikes l
        INNER JOIN tbUsers u ON u.id = l.userid
        WHERE postid = ?`,
        [params.id])
    return rows;
}