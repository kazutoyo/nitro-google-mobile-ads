import { expect } from 'e2e'
import { test } from './fixtures'

test.describe('UMP consent', () => {
  test('reads the consent state in the Example', async ({ app, agent, device, screen }) => {
    await app.open()
    await agent.act(
      'Open the tools screen by tapping {tools}. If the Google native ad validator appears before or after the tap, dismiss it and tap {tools} again. Finish when the {privacy} control is visible.',
      {
        params: { tools: 'Ad Inspector and overlay tests', privacy: 'Privacy and consent' },
        maxSteps: 8,
      },
    )
    await screen.getByText('Privacy and consent', { exact: true }).waitFor()

    await agent.act('Open {privacy} and tap {read}.', {
      params: { privacy: 'Privacy and consent', read: 'Read consent state' },
      maxSteps: 6,
    })

    await expect(device.locator('label="Consent state available"')).toBeVisible()
    await expect(device.locator('label="Consent status: unknown"')).toBeVisible()
    await expect(device.locator('label="Can request ads: no"')).toBeVisible()
  })
})
