import { getCustomRepository } from 'typeorm'
import { Post } from '../entities/Post'
import { PostRepository } from '../repositories/PostRepository'

export class GetAllPostsByUserService {
    private postRepository: PostRepository

    constructor (postRepository: PostRepository = getCustomRepository(PostRepository)) {
      this.postRepository = postRepository
    }

    async execute (author: string): Promise<Post[]> {
      const posts: Post[] = await this.postRepository.getAllByUser(author)
      return posts
    }
}
