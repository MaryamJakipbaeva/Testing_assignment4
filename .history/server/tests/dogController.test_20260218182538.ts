import {expect, test, vi} from 'vitest'
import {getDogImage} from '../controllers/dogController'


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