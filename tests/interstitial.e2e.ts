import { expect } from 'e2e'
import { test } from './fixtures'

test.describe('Interstitial ad', () => {
  test('presents the Google demo interstitial', { platforms: ['ios'] }, async ({ app, agent, device }) => {
    await app.open()
    await agent.act(
      'Open the full-screen test ad using {button}. If the native ad validator is covering the button, dismiss the validator first. Leave the full-screen ad open without tapping it.',
      { params: { button: 'Show interstitial' }, maxSteps: 8 },
    )

    await expect(device.locator('role=button label="Close Advertisement"')).toBeVisible()
  })
})
