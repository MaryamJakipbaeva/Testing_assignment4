import {expect, test} from 'vitest'
import {getRandomDogImage} from '../services/dogService'

test('getRandomDogImage returns a valid dog image response', async () => {
  const response = await getRandomDogImage()
  
  expect(response).toHaveProperty('imageUrl')