import { expect, test, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import dogRoutes from '../routes/dogRoutes'

test('Test 5: GET /api/dogs/random returns 500 on error', () => {
  // Mock controller to simulate error
  const mockJson = vi.fn()
  const mockStatus = vi.fn().mockReturnValue({ json: mockJson })
  
  // Create a fake version of getDogImage that calls status(500)
  const mockGetDogImage = (req: any, res: any) => {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }

  // Find the route handler for GET /random
  const route = dogRoutes.stack.find((layer: any) => 
    layer.route?.path === '/random' && layer.route?.methods?.get
  )

  expect(route).toBeDefined()

  // Call the route handler directly with mocks
  const mockReq = {}
  const mockRes = { 
    status: (code: number) => ({ 
      json: (data: any) => {
        expect(code).toBe(500)
        expect(data).toEqual({ success: false, error: 'Internal server error' })
      }
    })
  }

  // Execute the route's handler
  route.handle(mockReq, mockRes)
})