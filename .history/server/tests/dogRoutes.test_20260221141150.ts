import { expect, test, vi, beforeEach } from 'vitest'
import request from 'supertest'
import express from 'express'
import dogRoutes from '../routes/dogRoutes'
import * as dogController from '../controllers/dogController'

// Mock the entire controller
vi.mock('../controllers/dogController')

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks()
})

test('Test 4: GET /api/dogs/random returns 200 and dog data', async () => {
  // 1️⃣ ARRANGE: Create mock data
  const mockDogData = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
    status: 'success'
  }

  const mockResponse = {
    success: true,
    data: mockDogData
  }

  // Mock the controller implementation
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.json(mockResponse)
  })

  // Create a test Express app
  const app = express()
  app.use(express.json())  // Important: add this!
  app.use('/api/dogs', dogRoutes)

  // 2️⃣ ACT: Make request with increased timeout
  const response = await request(app)
    .get('/api/dogs/random')
    .timeout(10000)  // Increase timeout to 10 seconds

  // 3️⃣ ASSERT: Check the response
  expect(response.status).toBe(200)
  expect(response.body).toEqual(mockResponse)
  expect(response.body.success).toBe(true)
  expect(response.body.data.imageUrl).toBe(mockDogData.imageUrl)
  
  // Verify controller was called
  expect(dogController.getDogImage).toHaveBeenCalled()
}, 10000)  // Test timeout 10 seconds