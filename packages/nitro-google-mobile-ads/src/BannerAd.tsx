import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NativeBannerAdView, type BannerAdSize } from './specs/NativeBannerAdView.nitro'

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    BannerAdView: { view: NativeBannerAdView; props: Omit<SharedViewProps, 'children'> }
  }
}

const BannerAdHost = registerView('BannerAdView', () => new NativeBannerAdView(), viewPropsSetters)

/** Props for a {@link BannerAd}. */
export interface BannerAdProps extends Omit<SharedViewProps, 'children'> {
  adUnitId: string
  /** The banner width in points. Defaults to the window width. */
  width?: number
  onAdLoaded?: (size: BannerAdSize) => void
  onAdFailedToLoad?: (error: Error) => void
}

/** An anchored adaptive banner. It takes no space until an ad loads. Changing `adUnitId` or `width` loads a new ad. */
export function BannerAd(props: BannerAdProps) {
  const { adUnitId, width = 0, onAdLoaded, onAdFailedToLoad, layout, ...viewProps } = props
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
    view.load(adUnitId, width).then(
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
  }, [adUnitId, width])

  return (
    <BannerAdHost
      {...viewProps}
      ref={ref}
      layout={{ alignSelf: 'center', width: size?.width ?? 0, height: size?.height ?? 0, ...layout }}
    />
  )
}
