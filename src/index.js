import { Elysia } from 'elysia'
import { node } from '@elysiajs/node'
import { cors } from '@elysiajs/cors'

import { postApi } from './modules/posts/index.js'
import { commentApi } from './modules/comments/index.js'
import { likesApi } from './modules/likes/index.js'
import authApp from './modules/auth/auth.js'
import authMiddleware from './modules/auth/middleware.js'

//const posts = await getLastestPosts()
//console.log(posts[0])
//console.log(await getUserPosts(1));

const api = new Elysia({ adapter: node() })
	.use(cors({
		origin: "http://127.0.0.1:5500",
		credentials: true,   
	}))
	.use(authApp)
	.use(commentApi)

	.use(authMiddleware)
	/* Everything authMiddleware requires auth */
	.use(likesApi)
	.use(postApi)

	.listen(3000, ({ hostname, port }) => {
		console.log(
			`🦊 Elysia is up at ${hostname}:${port}`
		)
	})