import { Elysia, t } from 'elysia'
import { node } from '@elysiajs/node'
import { getLastestPosts, getPostById, createPost } from './service.js'

export const postApi = new Elysia({ prefix: '/posts' })
    .get('', getLastestPosts)
    .get('/:id', getPostById)
    .post('/upload', async (ctx) => {
        return createPost(ctx)
    }, {
        image: t.Optional(t.File({
            type: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
        })),
        text: t.String(),
        heading: t.String()
    })