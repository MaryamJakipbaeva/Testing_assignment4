import {expect, test, vi} from 'vitest'
import {getDogImage} from '../controllers/dogController.ts'
import * as dogService from '../services/dogService.ts'

test('one positive test for dogController',async () => {
//mocked, fake food
const mockDogData = {
  imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
  status: 'success'
}
// Mock the getRandomDogImage function to return the mock data, you call the kitchen
vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue(mockDogData)

// fake customers
const mockReq = {} as any

const mockRes = {
  json: vi.fn(),
  status: vi.fn()
} as any
//call the waiter(controller)
await getDogImage(mockReq , mockRes )

//check if it returns the right data to the customer
expect (mockRes.json).toHaveBeenCalledWith({
  success: true,
  data: mockDogData
})
//check it service was called
expect(dogService.getRandomDogImage).toHaveBeenCalledOnce()

})