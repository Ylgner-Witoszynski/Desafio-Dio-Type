import { Post } from '../entities/Post'
import { getMockContentList } from '../__mocks__/mockContentList'
import { makeMockRequest } from '../__mocks__/mockRequest'
import { makeMockResponse } from '../__mocks__/mockResponse'
import { GetAllPostsByUserController } from './GetAllPostsByUserController'

let mockExecute = jest.fn()

jest.mock('../services/GetAllPostsByUserService', () => {
  return {
    GetAllPostsByUserService: jest.fn().mockImplementation(() => {
      return {
        execute: mockExecute
      }
    })
  }
}
)

describe('GetAllPostsByUserController', () => {
  it('Should return status 200 and a empty array when the user does not have posts', async () => {
    mockExecute = jest.fn().mockResolvedValue([])

    const getAllPostsByUserController = new GetAllPostsByUserController()

    const request = makeMockRequest({
      params: {
        author: 'test@test.com'
      }
    })
    const response = makeMockResponse()

    await getAllPostsByUserController.handle(request, response)

    expect(mockExecute).toBeCalledWith('test@test.com')
    expect(response.state.status).toBe(200)
    expect(response.state.json).toMatchObject([])
  })

  it('Should return status 200 and all posts from the user', async () => {
    const mockPostList: Post[] = getMockContentList().filter(post => post.author === 'test1@dio.com')
    mockExecute = jest.fn().mockResolvedValueOnce(mockPostList)

    const getAllPostsByUserController = new GetAllPostsByUserController()

    const request = makeMockRequest({
      params: {
        author: 'test1@dio.com'
      }
    })
    const response = makeMockResponse()

    await getAllPostsByUserController.handle(request, response)

    expect(response.state.status).toBe(200)
    expect(response.state.json).toMatchObject(mockPostList)
  })

  it('Should return status 500 when have error server', async () => {
    mockExecute = jest.fn().mockImplementation(() => {
      throw new Error()
    })

    const getAllPostsByUserController = new GetAllPostsByUserController()

    const request = makeMockRequest({
      params: {
        author: 'test@test.com'
      }
    })
    const response = makeMockResponse()

    await getAllPostsByUserController.handle(request, response)

    expect(mockExecute).toBeCalledWith('test@test.com')
    expect(response.state.status).toBe(500)
    expect(response.state.json).toMatchObject({ message: 'Error' })
  })
})
