import { Elysia } from "elysia";
import jwt from "@elysiajs/jwt";
import { node } from '@elysiajs/node'

export const authMiddleware = new Elysia( {adapter: node()} )
    .use(jwt({ name: "jwt", secret: "JPB0B10UAYYAEECZMGEZ" }))

    .derive({ as: "global" }, async ({ jwt, cookie: { session } }) => {
        const user = session.value ? await jwt.verify(session.value) : null;
        //console.log("cookie session value:", session.value); // debugging
        //console.log("verified user:", user); // debugging
        return { user };
    })

    .onBeforeHandle({ as: "global" }, ({ user, status }) => {
        //console.log("user in guard:", user); // debugging
        if (!user) { return status(401, "Unauthorized") }
    });
export default authMiddleware;