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

test('Test 4: GET /api/dogs/random returns 200 and dog data', async () => {
  // Mock data
  const mockDogData = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
    status: 'success'
  }

  // Mock controller success
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.json({
      success: true,
      data: mockDogData
    })
  })

  // Create test app
  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  // Make request WITHOUT timeout
  const response = await request(app)
    .get('/api/dogs/random')

  // Check response
  expect(response.status).toBe(200)
  expect(response.body).toEqual({
    success: true,
    data: mockDogData
  })
  expect(dogController.getDogImage).toHaveBeenCalled()
})