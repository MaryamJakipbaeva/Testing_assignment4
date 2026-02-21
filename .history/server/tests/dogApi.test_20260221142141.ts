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

test('Test 5: GET /api/dogs/random returns 500 on error', async () => {
  // Mock controller failure
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    })
  })

  // Create test app
  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  // Make request WITHOUT timeout
  const response = await request(app)
    .get('/api/dogs/random')

  // Check error response
  expect(response.status).toBe(500)
  expect(response.body).toEqual({
    success: false,
    error: 'Internal server error'
  })
  expect(dogController.getDogImage).toHaveBeenCalled()
})