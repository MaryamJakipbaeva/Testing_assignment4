import {expect, test, vi} from 'vitest'
import {getRandomDogImage} from '../services/dogService'


test('one positive test for dogService',async () => {

const mockApiResponse = {
  success: true,
      data: dogData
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

})