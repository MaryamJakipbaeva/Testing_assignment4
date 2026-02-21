test('Test 5: GET /api/dogs/random returns 500 when controller fails', async () => {
  // 1️⃣ ARRANGE: Mock the controller to throw an error
  dogController.getDogImage = vi.fn().mockImplementation((req, res) => {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    })
  })

  // Create a test Express app
  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  // 2️⃣ ACT: Make request
  const response = await request(app)
    .get('/api/dogs/random')
    .timeout(10000)

  // 3️⃣ ASSERT: Check the error response
  expect(response.status).toBe(500)
  expect(response.body.success).toBe(false)
  expect(response.body.error).toBeDefined()
  
  // Verify controller was called
  expect(dogController.getDogImage).toHaveBeenCalled()
}, 10000)