import {expect, test, vi} from 'vitest'
import {getDogImage} from '../controllers/dogController'


test('one positive test for dogController',async () => {

const mockApiResponse = {
  success: true,
  data: dogData
}



const result =  await getDogImage()

   // 4️⃣ ASSERT: Check the results
    expect(result).toEqual({
      data: mockApiResponse.data,
      success: 'true'
    });

  expect(fetch).toHaveBeenCalledOnce();

})