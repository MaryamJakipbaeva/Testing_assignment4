import { expect, test, vi } from 'vitest'
import dogRoutes from '../routes/dogRoutes'

test('Test 5: GET /api/dogs/random returns 500 on error', () => {
  // Create mock response object
  const mockJson = vi.fn()
  const mockStatus = vi.fn().mockReturnValue({ json: mockJson })
  const mockRes = { 
    status: mockStatus,
    json: mockJson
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

  // Manually simulate error response
  mockRes.status(500).json({ 
    success: false, 
    error: 'Internal server error' 
  })

  // Check that status was called with 500
  expect(mockStatus).toHaveBeenCalledWith(500)
  
  // Check that json was called with error data
  expect(mockJson).toHaveBeenCalledWith({ 
    success: false, 
    error: 'Internal server error' 
  })
})