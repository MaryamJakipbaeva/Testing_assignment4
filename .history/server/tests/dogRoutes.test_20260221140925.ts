import { expect, test, vi } from 'vitest'
import request from 'supertest'
import express from 'express'
import dogRoutes from '../routes/dogRoutes'
import * as dogController from '../controllers/dogController'

// Mock the entire controller
vi.mock('../controllers/dogController')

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

  // Mock the controller to return our mock data
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.json(mockResponse)
  })

  // Create a test Express app
  const app = express()
  app.use('/api/dogs', dogRoutes)

  // 2️⃣ ACT: Make a real request to the endpoint
  const response = await request(app)
    .get('/api/dogs/random')
    .expect('Content-Type', /json/)
    .expect(200)

  // 3️⃣ ASSERT: Check the response
  expect(response.body).toEqual(mockResponse)
  expect(response.body.success).toBe(true)
  expect(response.body.data.imageUrl).toBe(mockDogData.imageUrl)
  
  // Verify controller was called
  expect(dogController.getDogImage).toHaveBeenCalled()
})