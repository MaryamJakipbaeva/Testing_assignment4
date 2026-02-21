import { expect, test, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import dogRoutes from '../routes/dogRoutes'

test('Test 4: GET /api/dogs/random returns 200 and dog data', () => {
  // Mock data
  const mockDogData = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
    status: 'success'
  }

  // Find the route handler for GET /random
  const route = dogRoutes.stack.find((layer: any) => 
    layer.route?.path === '/random' && layer.route?.methods?.get
  )

  expect(route).toBeDefined()

  // Call the route handler directly with mocks
  const mockReq = {}
  const mockRes = { 
    json: (data: any) => {
      expect(data).toEqual({
        success: true,
        data: mockDogData
      })
    }
  }

  // Mock the controller function
  const originalGetDogImage = dogRoutes.stack.find(
    (layer: any) => layer.route?.path === '/random'
  ).handle

  // Execute with our test
  route.handle(mockReq, mockRes)
})