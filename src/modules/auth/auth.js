import { Elysia } from "elysia";
import jwt from "@elysiajs/jwt";
import { db } from "../database.js"
import * as bcrypt from 'bcrypt'


const saltRounds = 10; // salt for bcrypt

const authApp = new Elysia({ prefix: "/auth" })
    .use(jwt({ name: "jwt", secret: "JPB0B10UAYYAEECZMGEZ" }))

    .post("/register", async ({ body }) => {
        const { firstname, lastname, age, gender, password, username } = body;

        bcrypt.hash(password, saltRounds, async function (err, hash) {
            if (!err) {
                await db.query(
                    "INSERT INTO tbUsers (firstname, lastname, age, gender, password, username) VALUES (?, ?, ?, ?, ?, ?)",
                    [firstname, lastname, age, gender, hash, username]
                );
            } else {
                console.log("Error: idk how you could mess this up but your bcrypt broke, dumbass")
            }
        });

        // TODO: Handle autologin

        return { message: "Logged in" };
    })
    .post("/login", async ({ body, jwt, cookie: { session }, status }) => {
        const { username, password } = body;

        const rows = await db.query("SELECT * FROM tbUsers WHERE username = ?", [username]);
        const user = rows[0];

        if (!user) {
            return status(401, "Invalid credentials");
        }

        const passwordMatch = await new Promise((resolve, reject) => {
            bcrypt.compare(password, user.password, (err, result) => {
                if (err) reject(err);
                else resolve(result);
            });
        });

        if (!passwordMatch) {
            return status(401, "Invalid credentials");
        }

        session.set({
            value: await jwt.sign({ id: user.id, username: user.username }),
            httpOnly: true,
            maxAge: 7 * 86400,
            path: "/",
        });

        return { message: "Logged in" };
    })
    .post("/logout", ({ cookie: { session } }) => {
        session.remove();
        return { message: "Logged out" };
    });

export default authApp;