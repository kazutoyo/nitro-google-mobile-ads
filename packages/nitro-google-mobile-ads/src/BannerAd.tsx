import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NativeBannerAdView, type BannerAdSize, type BannerSize } from './specs/NativeBannerAdView.nitro'

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    BannerAdView: { view: NativeBannerAdView; props: Omit<SharedViewProps, 'children'> }
  }
}

const BannerAdHost = registerView('BannerAdView', () => new NativeBannerAdView(), viewPropsSetters)

/** Props for a {@link BannerAd}. */
export interface BannerAdProps extends Omit<SharedViewProps, 'children'> {
  adUnitId: string
  /** Fixed or adaptive banner size. Defaults to anchored adaptive. */
  size?: BannerSize
  /** Max height in points for inline adaptive banners. Defaults to the device height. */
  maxHeight?: number
  /** The adaptive banner width in points. Defaults to the window width. */
  width?: number
  onAdLoaded?: (size: BannerAdSize) => void
  onAdFailedToLoad?: (error: Error) => void
}

/** A banner that takes up space after an ad loads. */
export function BannerAd(props: BannerAdProps) {
  const { adUnitId, width, size: bannerSize, maxHeight } = props
  const requestKey = JSON.stringify([adUnitId, width, bannerSize, maxHeight])
  return <BannerRequest key={requestKey} {...props} />
}

function BannerRequest(props: BannerAdProps) {
  const { adUnitId, width = 0, size: bannerSize = 'anchored', maxHeight = 0, onAdLoaded, onAdFailedToLoad, layout, ...viewProps } = props
  const ref = useRef<NativeBannerAdView>(null)
  const [size, setSize] = useState<BannerAdSize>()
  const callbacks = useRef({ onAdLoaded, onAdFailedToLoad })

  useLayoutEffect(() => {
    callbacks.current = { onAdLoaded, onAdFailedToLoad }
  })

  useEffect(() => {
    const view = ref.current
    if (view === null) return
    let active = true
    view.load(adUnitId, width, bannerSize, maxHeight).then(
      (loaded) => {
        if (!active) return
        setSize(loaded)
        callbacks.current.onAdLoaded?.(loaded)
      },
      (error: Error) => {
        if (active) callbacks.current.onAdFailedToLoad?.(error)
      },
    )
    return () => {
      active = false
    }
  }, [adUnitId, width, bannerSize, maxHeight])

  return (
    <BannerAdHost
      {...viewProps}
      ref={ref}
      layout={{ alignSelf: 'center', width: size?.width ?? 0, height: size?.height ?? 0, ...layout }}
    />
  )
}
