import { expect } from 'e2e'
import { test } from './fixtures'

test.describe('Example startup', () => {
  test('initializes Google Mobile Ads with all 18 adapters linked', async ({ app, screen }) => {
    await app.open()

    await expect(screen.getByText('Adapters: 18/18 linked')).toBeVisible()
  })
})
