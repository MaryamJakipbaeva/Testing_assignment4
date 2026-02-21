import {expect, test, vi} from 'vitest'
import {getRandomDogImage} from '../services/dogService'
import { stat } from 'fs'

test('one positive test for dogService',async () => {

const mockApiResponse = {
  message: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
  status: 'success'
}

global.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => mockApiResponse
})

const result =  await getRandomDogImage()

   // 4️⃣ ASSERT: Check the results
    expect(result).toEqual({
      imageUrl: mockApiResponse.message,
      status: 'success'
    });

  expect(fetch).toHaveBeenCalledOnce();

}),

test('one negative test for dogService',async () => {

  const mockApiResponse = {
  ok: false,
  status: 500
}

global.fetch = vi.fn().mockResolvedValue({
  ok: false,
  status: 500
})

await expect(getRandomDogImage()).rejects.toThrow('Failed to fetch dog image: Dog API returned status undefined');

  expect(fetch).toHaveBeenCalledOnce();

})