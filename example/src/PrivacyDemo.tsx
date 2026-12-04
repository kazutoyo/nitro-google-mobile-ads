import { useRef, useState, type ComponentType } from 'react'
import { Text, View } from 'nitro-ui-renderer'
import {
  gatherConsent,
  getConsentInfo,
  resetConsent,
  showPrivacyOptionsForm,
  useConsentInfo,
  type ConsentInfo,
} from 'nitro-google-mobile-ads'

export function PrivacyDemo({ Button, onBack }: {
  Button: ComponentType<{ title: string; onPress: () => void }>
  onBack: () => void
}) {
  const info = useConsentInfo()
  const [message, setMessage] = useState('')
  const busy = useRef(false)

  async function run(operation: () => Promise<ConsentInfo>) {
    if (busy.current) return
    busy.current = true
    setMessage('Checking consent…')
    try {
      await operation()
      setMessage('Consent state available')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error))
      await getConsentInfo().catch(() => undefined)
    } finally {
      busy.current = false
    }
  }

  return (
    <View layout={{ width: '90%', alignItems: 'center' }}>
      <Text>Privacy and consent</Text>
      {info && (
        <>
          <Text>{`Consent status: ${info.status}`}</Text>
          <Text>{`Can request ads: ${info.canRequestAds ? 'yes' : 'no'}`}</Text>
          <Text>{`Privacy options: ${info.privacyOptionsRequirement}`}</Text>
        </>
      )}
      {message && <Text>{message}</Text>}
      <Button title="Read consent state" onPress={() => void run(getConsentInfo)} />
      <Button title="Request consent" onPress={() => void run(() => gatherConsent())} />
      {info?.privacyOptionsRequirement === 'required' && (
        <Button title="Open privacy options" onPress={() => void run(showPrivacyOptionsForm)} />
      )}
      <Button title="Reset consent (debug)" onPress={() => void run(resetConsent)} />
      <Button title="Back to tools" onPress={onBack} />
    </View>
  )
}
