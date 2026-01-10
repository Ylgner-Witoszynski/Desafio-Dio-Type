import { Request, Response } from 'express'
import { GetAllPostsByUserService } from '../services/GetAllPostsByUserService'

export class GetAllPostsByUserController {
  async handle (request: Request, response: Response): Promise<Response> {
    const { author } = request.params
    const getAllPostsByUserService = new GetAllPostsByUserService()

    try {
      const posts = await getAllPostsByUserService.execute(author)
      return response.status(200).json(posts)
    } catch (error) {
      return response.status(500).json({ message: 'Error' })
    }
  }
}
