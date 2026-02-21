import {expect, test} from 'vitest'
import {getRandomDogImage} from '../services/dogService'

test('getRandomDogImage returns a valid dog image response', () => {
  expect(getRandomDogImage()).toHaveProperty('status', 'success')
})
