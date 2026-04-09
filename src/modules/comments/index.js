import { Elysia } from 'elysia'
import { node } from '@elysiajs/node'
import { getCommentsForPost, createComment } from './service.js'

export const commentApi = new Elysia({ adapter: node(), prefix: '/comments' })
    .get('/post/:id', getCommentsForPost)
    .post('/posts/:id', createComment)