import mockConnection from '../__mocks__/mockConnection'
import { Post } from '../entities/Post'
import { getMockContentList } from '../__mocks__/mockContentList'
import { GetAllPostsByUserService } from './GetAllPostsByUserService'

jest.mock('../repositories/PostRepository')

const postRepositoryMock = require('../repositories/PostRepository')
const getAllPostsByUserService = new GetAllPostsByUserService(postRepositoryMock)

describe('GetAllPostsByUserService', () => {
  const mockPostList: Post[] = getMockContentList()

  beforeEach(async () => {
    await mockConnection.create()
  })

  afterEach(async () => {
    await mockConnection.close()
  })

  it('Should return all posts from a user', async () => {
    const author = 'test1@dio.com'
    const expectedPosts = mockPostList.filter(post => post.author === author)
    postRepositoryMock.getAllByUser = jest.fn()
      .mockImplementation(() => Promise.resolve(expectedPosts))

    const posts = await getAllPostsByUserService.execute(author)

    expect(postRepositoryMock.getAllByUser).toHaveBeenCalledWith(author)
    expect(posts).toMatchObject(expectedPosts)
  })

  it('Should return an empty array when the user does not have posts', async () => {
    const author = 'nonexistent@user.com'
    postRepositoryMock.getAllByUser = jest.fn()
      .mockImplementation(() => Promise.resolve([]))

    const posts = await getAllPostsByUserService.execute(author)

    expect(postRepositoryMock.getAllByUser).toHaveBeenCalledWith(author)
    expect(posts).toMatchObject([])
  })
})
