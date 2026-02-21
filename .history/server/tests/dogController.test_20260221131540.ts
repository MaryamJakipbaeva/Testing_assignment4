import {expect, test, vi} from 'vitest'
import {getDogImage} from '../controllers/dogController'


test('one positive test for dogController',async () => {

const mockApiResponse = {
  message: 'https://images.dog.ceo/breeds/terrier+welsh-lucy.jpg',
  status: 'success'
}
resolve.json = async () => mockApiResponse

)