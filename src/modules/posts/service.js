import { db } from '../database.js'
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import * as fs from 'fs';

const uploadDir = './data/uploads'
mkdirSync(uploadDir, { recursive: true })

export async function getLastestPosts() {
    const rows = await db.query(`
        SELECT
            p.id,
            p.heading,
            p.body,
            p.createdtime,
            u.id AS userid,
            u.firstname,
            u.lastname,
            COUNT(l.id) AS likecount
        FROM tbPosts p
        INNER JOIN tbUsers u ON u.id = p.userid
        LEFT JOIN tbLikes l  ON l.postid = p.id
        GROUP BY p.id, p.heading, p.body, p.createdtime, u.id, u.firstname, u.lastname
        ORDER BY p.createdtime DESC
    `);

    return rows.map(row => ({
        id: row.id,
        heading: row.heading,
        body: row.body,
        createdtime: row.createdtime,
        likecount: Number(row.likecount),
        author: {
            id: row.userid,
            firstname: row.firstname,
            lastname: row.lastname,
        }
    }));
}

export async function getPostById({ params }) {
    const rows = await db.query('SELECT * FROM tbPosts WHERE id = ?', [params.id])
    return rows;
}

export async function getPostByUserid(userid) {
    const rows = await db.query('SELECT * FROM tbPosts WHERE userid = ?', [userid])
    return rows;
}

/* POST */
export async function createPost({ body, user }) {
    let storedpath = null;
    
    mkdirSync(userDir, { recursive: true })
    if (body.image !== 'undefined') {
        const userDir = join(uploadDir, String(user.id))
        const file = body.image
        const buffer = Buffer.from(await file.arrayBuffer())
        const filename = `${Date.now()}-${file.name}`

        const filepath = join(userDir, filename)
        storedpath = `${user.id}/${filename}`

        writeFileSync(filepath, buffer)
        //await fs.promises.writeFile(filepath, buffer)
    }

    await db.query('INSERT INTO tbPosts (userid, heading, body, image) VALUES (?, ?, ?, ?)', [user.id, body.heading, body.text, storedpath ?? null])
    return { success: true }
}
