import { useEffect, useMemo, useRef, useState } from 'react'
import { Platform } from 'nitro-ui-core'
import { AppOpenAd, BannerAd, InterstitialAd, MobileAds, NativeAd, PictureInPictureAd, RewardedAd, RewardedInterstitialAd, SqueezebackAd, type EarnedReward } from 'nitro-google-mobile-ads'
import { PrivacyDemo } from './PrivacyDemo'
import { adapterVersions } from './adapterVersions'
import { TapGestureRecognizer, Text, View } from 'nitro-ui-renderer'

// https://developers.google.com/admob/ios/test-ads
// https://developers.google.com/admob/android/next-gen/test-ads
const ids = Platform.select({
  ios: {
    banner: '2435281174',
    interstitial: '4411468910',
    rewarded: '1712485313',
    appOpen: '5575463023',
    rewardedInterstitial: '6978759866',
    native: '3986624511',
    pictureInPicture: '8810945611',
    squeezeback: '2087358192',
  },
  android: {
    banner: '9214589741',
    interstitial: '1033173712',
    rewarded: '5224354917',
    appOpen: '9257395921',
    rewardedInterstitial: '5354046379',
    native: '2247696110',
    pictureInPicture: '9657123429',
    squeezeback: '9983381271',
  },
})!

const testUnit = (id: keyof typeof ids) => 'ca-app-pub-3940256099942544/' + ids[id]

function Button({ title, onPress }: { title: string; onPress: () => void }) {
  const gestures = useMemo(() => {
    const tap = new TapGestureRecognizer()
    tap.onTap = onPress
    return [tap]
  }, [onPress])
  return (
    <View gestureRecognizers={gestures} style={{ cornerRadius: 12, background: 0x007affff }} layout={{ marginTop: 12, paddingVertical: 12, paddingHorizontal: 20 }}>
      <Text color="white">{title}</Text>
    </View>
  )
}

type FullScreenAd = { load(): Promise<void> }

export function App() {
  const [adapters, setAdapters] = useState<Record<string, string | undefined>>()
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState('Initializing…')
  const [rewardOffer, setRewardOffer] = useState(false)
  const [overlayTests, setOverlayTests] = useState(false)
  const [privacyDemo, setPrivacyDemo] = useState(false)
  const [sdkAdapterCount, setSdkAdapterCount] = useState<number>()
  const overlay = useRef<PictureInPictureAd | SqueezebackAd>(null)
  const busy = useRef(false)

  useEffect(() => {
    MobileAds.initialize().then(() => {
      setAdapters(adapterVersions())
      setSdkAdapterCount(MobileAds.getAdapterInitializationStatuses().filter(adapter => adapter.isReady).length)
      setReady(true)
      setStatus('Ready')
    }, (e: Error) => setStatus(`Init failed: ${e.message}`))
  }, [])

  async function show<T extends FullScreenAd>(ad: T, title: string, present: (ad: T, onReward: (reward: EarnedReward) => void) => Promise<void>) {
    if (busy.current) return
    busy.current = true
    setStatus(`Loading ${title}…`)
    try {
      await ad.load()
      let earned = false
      await present(ad, (reward) => {
        earned = true
        setStatus(`Earned ${reward.amount} ${reward.type}`)
      })
      if (!earned) setStatus(`${title} closed`)
    } catch (error) {
      setStatus(`${title} failed: ${(error as Error).message}`)
    } finally {
      busy.current = false
    }
  }

  async function openAdInspector() {
    if (busy.current) return
    busy.current = true
    try {
      await MobileAds.openAdInspector()
    } catch (error) {
      setStatus(`Ad Inspector: ${(error as Error).message}`)
    } finally {
      busy.current = false
    }
  }

  async function showOverlay(ad: PictureInPictureAd | SqueezebackAd, title: string) {
    if (busy.current) return
    busy.current = true
    setStatus(`Loading ${title}…`)
    try {
      await ad.load()
      overlay.current = ad
      setStatus(`Presenting ${title}`)
      await ad.show()
      setStatus(`${title} closed`)
    } catch (error) {
      setStatus(`${title} failed: ${(error as Error).message}`)
    } finally {
      overlay.current = null
      busy.current = false
    }
  }

  if (privacyDemo) {
    return (
      <View layout={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <PrivacyDemo Button={Button} onBack={() => setPrivacyDemo(false)} />
      </View>
    )
  }

  return (
    <View layout={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{status}</Text>
      {adapters && (
        <Text color={0x666666ff}>{`Adapters: ${Object.values(adapters).filter(Boolean).length}/${Object.keys(adapters).length} linked`}</Text>
      )}
      {ready && (
        <>
          {overlayTests ? (
            <>
              {sdkAdapterCount !== undefined && <Text>{`SDK adapters ready: ${sdkAdapterCount}`}</Text>}
              <Button title="Privacy and consent" onPress={() => setPrivacyDemo(true)} />
              <Button title="Open Ad Inspector" onPress={() => void openAdInspector()} />
              <Button title="Show picture-in-picture" onPress={() => void showOverlay(new PictureInPictureAd(testUnit('pictureInPicture')), 'Picture-in-picture')} />
              <Button title="Show squeezeback" onPress={() => void showOverlay(new SqueezebackAd(testUnit('squeezeback')), 'Squeezeback')} />
              <Button title="Hide overlay" onPress={() => overlay.current?.hide()} />
              <Button title="Back to ad formats" onPress={() => { overlay.current?.hide(); setOverlayTests(false) }} />
            </>
          ) : rewardOffer ? (
            <>
              <Text>Watch this test ad to earn its reward?</Text>
              <Button title="Watch ad" onPress={() => {
                setRewardOffer(false)
                void show(new RewardedInterstitialAd(testUnit('rewardedInterstitial')), 'Rewarded interstitial', (ad, onReward) => ad.show(onReward))
              }} />
              <Button title="Skip" onPress={() => setRewardOffer(false)} />
            </>
          ) : (
            <>
              <Button title="Ad Inspector and overlay tests" onPress={() => setOverlayTests(true)} />
              <Button title="Show interstitial" onPress={() => void show(new InterstitialAd(testUnit('interstitial')), 'Interstitial', ad => ad.show())} />
              <Button title="Show rewarded" onPress={() => void show(new RewardedAd(testUnit('rewarded')), 'Rewarded', (ad, onReward) => ad.show(onReward))} />
              <Button title="Show app open" onPress={() => void show(new AppOpenAd(testUnit('appOpen')), 'App open', ad => ad.show())} />
              <Button title="Show rewarded interstitial" onPress={() => setRewardOffer(true)} />
            </>
          )}
          {!overlayTests && <NativeAd
            adUnitId={testUnit('native')}
            layout={{ width: '90%', marginTop: 12 }}
            onAdLoaded={() => setStatus('Native ad loaded')}
            onAdFailedToLoad={(error) => setStatus(`Native ad failed: ${error.message}`)}
          />}
          {!overlayTests && <BannerAd
            adUnitId={testUnit('banner')}
            layout={{ position: 'absolute', bottom: 40 }}
            onAdFailedToLoad={(error) => setStatus(`Banner failed: ${error.message}`)}
          />}
        </>
      )}
    </View>
  )
}
