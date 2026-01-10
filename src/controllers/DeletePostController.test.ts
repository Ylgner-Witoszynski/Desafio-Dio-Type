import { makeMockRequest } from '../__mocks__/mockRequest'
import { makeMockResponse } from '../__mocks__/mockResponse'
import { DeletePostController } from './DeletePostController'

let mockExecute = jest.fn()

jest.mock('../services/DeletePostService', () => {
  return {
    DeletePostService: jest.fn().mockImplementation(() => {
      return {
        execute: mockExecute
      }
    })
  }
})

describe('DeletePostController', () => {
  it('Should return status 204 when delete a post', async () => {
    mockExecute = jest.fn().mockResolvedValue(undefined)

    const deletePostController = new DeletePostController()

    const request = makeMockRequest({
      params: {
        id: 'some-uuid'
      }
    })
    const response = makeMockResponse()

    await deletePostController.handle(request, response)

    expect(mockExecute).toBeCalledWith('some-uuid')
    expect(response.state.status).toBe(204)
  })

  it('Should return status 500 when have server error', async () => {
    mockExecute = jest.fn().mockImplementation(() => {
      throw new Error()
    })

    const deletePostController = new DeletePostController()

    const request = makeMockRequest({
      params: {
        id: 'some-uuid'
      }
    })
    const response = makeMockResponse()

    await deletePostController.handle(request, response)

    expect(mockExecute).toBeCalledWith('some-uuid')
    expect(response.state.status).toBe(500)
    expect(response.state.json).toMatchObject({ message: 'Error' })
  })
})
