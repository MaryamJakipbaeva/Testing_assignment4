import {expect, test} from 'vitest'
import {getRandomDogImage} from '../services/dogService'

test('one positive test for dogService', () => {
  expect(getRandomDogImage()).toHaveBeenCalledOnce('status', 'notsuccess')
})
