import {expect, test, vi} from 'vitest'
import {getRandomDogImage} from '../services/dogService'


test('one positive test for dogController',async () => {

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
      data: mockApiResponse.data,
      success: 'true'
    });

  expect(fetch).toHaveBeenCalledOnce();

})