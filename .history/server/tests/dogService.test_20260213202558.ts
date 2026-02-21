import {expect, test} from 'vitest'
import {getRandomDogImage} from '../services/dogService'

test('one positive test for dogService', () => {

const mockApiResponse = {
  message: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
  status: 'success'

})
