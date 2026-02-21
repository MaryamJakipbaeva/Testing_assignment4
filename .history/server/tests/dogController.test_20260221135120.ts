import {expect, test, vi} from 'vitest'
import {getDogImage} from '../controllers/dogController'
import { get } from 'http'
import * as dogService from '../services/dogService'

test('one positive test for dogController',async () => {

const mockDogData = {
  imageUrl: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
  status: 'success'
}

dogService.getRandomDogImage = vi.fn().mockResolvedValue(mockDogData)
// fake customers
const mockReq = {}

const mockRes = {
  json: vi.fn(),
  status: vi.fn()
}
//call the qwaiter(controller)
await getDogImage(mockReq , mockRes )


expect (mockRes.json).toHaveBeenCalledWith({
  success: true,
  data: mockDogData
})

}
)