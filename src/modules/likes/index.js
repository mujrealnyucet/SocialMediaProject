import { Elysia } from 'elysia'
import { node } from '@elysiajs/node'
import { getUsersWhoLikedPost, toggleLikeForPost } from './service.js'
import authMiddleware from '../auth/middleware.js'

export const likesApi = new Elysia({ adapter: node(), prefix: '/likes' })
    .get('/post/:id', getUsersWhoLikedPost)
    .post('/post/:id', toggleLikeForPost)