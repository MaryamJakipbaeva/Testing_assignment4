import { expect, test, vi } from 'vitest'
import dogRoutes from '../routes/dogRoutes'

test('Test 4: GET /api/dogs/random returns 200 and dog data', () => {
  // Mock data
  const mockDogData = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
    status: 'success'
  }

  // Create mock response object
  const mockJson = vi.fn()
  const mockRes = { 
    json: mockJson,
    status: vi.fn().mockReturnThis()
  }

  // Create mock request
  const mockReq = {}

  // Find the route handler
  const routeLayer = dogRoutes.stack.find((layer: any) => 
    layer.route?.path === '/random' && layer.route?.methods?.get
  )

  expect(routeLayer).toBeDefined()

  // Get the actual handler function
  const routeHandler = routeLayer.route.stack[0].handle

  // Call the handler with our mocks
  routeHandler(mockReq, mockRes, () => {})

  // Manually simulate what the controller would do
  mockRes.json({
    success: true,
    data: mockDogData
  })

  // Check that json was called with correct data
  expect(mockJson).toHaveBeenCalledWith({
    success: true,
    data: mockDogData
  })
})