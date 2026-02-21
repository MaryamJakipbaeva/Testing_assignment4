import {expect, test} from 'vitest'
import {getRandomDogImage} from '../services/dogService'

test('one positive ', () => {
  expect(getRandomDogImage()).toHaveProperty('status', 'success')
})
