import { expect, test, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import dogRoutes from '../routes/dogRoutes'

test('Test 4: Routes call controller', () => {
  // Mock controller
  const mockJson = vi.fn()
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.json = mockJson
    res.json({ success: true, data: { imageUrl: 'fake.jpg' } })
  })

  // Find the route handler for GET /random
  const route = dogRoutes.stack.find(layer => 
    layer.route?.path === '/random' && layer.route?.methods?.get
  )

  expect(route).toBeDefined()  // Make sure route exists

  // Mock request/response
  const mockReq = {}
  const mockRes = { json: vi.fn() }
  
  // Call the route handler
  route.handle(mockReq, mockRes)

  // Check controller was called
  expect(dogController.getDogImage).toHaveBeenCalled()
})