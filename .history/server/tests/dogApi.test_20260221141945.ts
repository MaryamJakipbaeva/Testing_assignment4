import { expect, test, vi, beforeEach } from 'vitest'
import request from 'supertest'
import express from 'express'
import dogRoutes from '../routes/dogRoutes'
import * as dogController from '../controllers/dogController'

// Mock the controller
vi.mock('../controllers/dogController')

beforeEach(() => {
  vi.clearAllMocks()
})

// ✅ TEST 5: Negative test for routes
test('Test 5: GET /api/dogs/random returns 500 on error', async () => {
  // Mock controller failure
vi.spyOn(dogController, 'getDogImage').mockImplementation((req, res) => {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    })
  })

  // Create test app
  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  // Make request
  const response = await request(app)
    .get('/api/dogs/random')
    .timeout(5000)

  // Check error response
  expect(response.status).toBe(500)
  expect(response.body.success).toBe(false)
  expect(response.body.error).toBeDefined()
  expect(dogController.getDogImage).toHaveBeenCalled()
})