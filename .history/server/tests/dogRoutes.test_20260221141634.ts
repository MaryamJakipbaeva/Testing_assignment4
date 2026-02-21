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

// ✅ TEST 4: Positive test for routes
test('Test 4: GET /api/dogs/random returns 200 and dog data', async () => {
  // Mock data
  const mockDogData = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
    status: 'success'
  }

  const mockResponse = {
    success: true,
    data: mockDogData
  }

  // Mock controller success
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.json(mockResponse)
  })

  // Create test app
  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  // Make request
  const response = await request(app)
    .get('/api/dogs/random')
    .timeout(5000)

  // Check response
  expect(response.status).toBe(200)
  expect(response.body).toEqual(mockResponse)
  expect(response.body.success).toBe(true)
  expect(response.body.data.imageUrl).toBe(mockDogData.imageUrl)
  expect(dogController.getDogImage).toHaveBeenCalled()
})

// ✅ TEST 5: Negative test for routes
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