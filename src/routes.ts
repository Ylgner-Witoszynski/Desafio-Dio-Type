import { Router } from 'express'
import { MessageController } from './controllers/MessageController'
import { GetAllPostController } from './controllers/GetAllPostController'
import { GetAllPostsByUserController } from './controllers/GetAllPostsByUserController'
import { DeletePostController } from './controllers/DeletePostController'

const router = Router()

const messageController = new MessageController()
const getAllPostController = new GetAllPostController()
const getAllPostsByUserController = new GetAllPostsByUserController()
const deletePostController = new DeletePostController()

router.get('/', messageController.handle)
router.get('/posts', getAllPostController.handle)
router.get('/posts/:author', getAllPostsByUserController.handle)
router.delete('/posts/:id', deletePostController.handle)

export { router }
