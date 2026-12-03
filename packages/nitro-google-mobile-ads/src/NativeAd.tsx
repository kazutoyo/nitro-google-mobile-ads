import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NativeAdContentView } from './specs/NativeAdContentView.nitro'

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    NativeAdHost: { view: NativeAdContentView; props: Omit<SharedViewProps, 'children'> }
  }
}

const NativeAdHost = registerView('NativeAdHost', () => new NativeAdContentView(), viewPropsSetters)

export interface NativeAdProps extends Omit<SharedViewProps, 'children' | 'gestureRecognizers'> {
  adUnitId: string
  /** Localized ad attribution shown inside the ad. Defaults to "Ad". */
  adLabel?: string
  onAdLoaded?: () => void
  onAdFailedToLoad?: (error: Error) => void
}

/** A native ad template with SDK-managed media, clicks and AdChoices. */
export function NativeAd({ adUnitId, adLabel = 'Ad', onAdLoaded, onAdFailedToLoad, layout, ...props }: NativeAdProps) {
  const ref = useRef<NativeAdContentView>(null)
  const callbacks = useRef({ onAdLoaded, onAdFailedToLoad })
  const [loaded, setLoaded] = useState(false)

  useLayoutEffect(() => {
    callbacks.current = { onAdLoaded, onAdFailedToLoad }
  })

  useEffect(() => {
    const view = ref.current
    if (!view) return
    let active = true
    setLoaded(false)
    view.load(adUnitId, adLabel.trim() || 'Ad').then(
      () => {
        if (!active) return
        setLoaded(true)
        callbacks.current.onAdLoaded?.()
      },
      (error: Error) => {
        if (active) callbacks.current.onAdFailedToLoad?.(error)
      },
    )
    return () => {
      active = false
      view.clear()
    }
  }, [adUnitId, adLabel])

  return <NativeAdHost {...props} ref={ref} layout={{ width: '100%', height: 260, ...layout, minWidth: 144, minHeight: loaded ? 260 : 0, ...(loaded ? {} : { height: 0 }) }} />
}
