package com.margelo.nitro.googlemobileads

import android.app.Activity
import android.content.pm.ApplicationInfo
import com.google.android.ump.ConsentDebugSettings
import com.google.android.ump.ConsentInformation
import com.google.android.ump.ConsentRequestParameters
import com.google.android.ump.FormError
import com.google.android.ump.UserMessagingPlatform
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost

class HybridMobileAdsConsent : HybridMobileAdsConsentSpec() {
  companion object : HybridMobileAdsConsentSpec.Companion {
    override fun getConsentInfo(): Promise<ConsentInfo> = run { _, _, complete ->
      complete(null)
    }

    override fun requestConsentInfoUpdate(options: ConsentRequestOptions): Promise<ConsentInfo> =
      run { activity, info, complete ->
        val parameters = ConsentRequestParameters.Builder()
          .setTagForUnderAgeOfConsent(options.tagForUnderAgeOfConsent ?: false)
        options.debugSettings?.let { settings ->
          val debug = ConsentDebugSettings.Builder(activity)
          settings.testDeviceIds?.forEach(debug::addTestDeviceHashedId)
          val geography = when (settings.geography) {
            DebugGeography.EEA -> ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_EEA
            DebugGeography.REGULATEDUSSTATE -> ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_REGULATED_US_STATE
            DebugGeography.OTHER -> ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_OTHER
            else -> ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_DISABLED
          }
          parameters.setConsentDebugSettings(debug.setDebugGeography(geography).build())
        }
        info.requestConsentInfoUpdate(activity, parameters.build(), { complete(null) }, { complete(it) })
      }

    override fun showConsentFormIfRequired(): Promise<ConsentInfo> = run { activity, _, complete ->
      UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity, complete)
    }

    override fun showPrivacyOptionsForm(): Promise<ConsentInfo> = run { activity, _, complete ->
      UserMessagingPlatform.showPrivacyOptionsForm(activity, complete)
    }

    override fun resetConsent(): Promise<ConsentInfo> = run { activity, info, complete ->
      if (activity.applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0) info.reset()
      complete(null)
    }

    private fun run(
      operation: (Activity, ConsentInformation, (FormError?) -> Unit) -> Unit
    ): Promise<ConsentInfo> {
      val promise = Promise<ConsentInfo>()
      onMain {
        try {
          val activity = AndroidHost.activity
          val info = UserMessagingPlatform.getConsentInformation(activity.applicationContext)
          operation(activity, info) { error ->
            if (error == null) {
              promise.resolve(snapshot(info))
            } else {
              val code = when (error.errorCode) {
                1 -> "internal"
                2 -> "network"
                3 -> "invalidOperation"
                4 -> "timeout"
                else -> "unknown"
              }
              promise.reject(IllegalStateException("[UMP:$code] ${error.message} (native code: ${error.errorCode})"))
            }
          }
        } catch (error: Exception) {
          promise.reject(error)
        }
      }
      return promise
    }

    private fun snapshot(info: ConsentInformation): ConsentInfo = ConsentInfo(
      status = when (info.consentStatus) {
        ConsentInformation.ConsentStatus.REQUIRED -> ConsentStatus.REQUIRED
        ConsentInformation.ConsentStatus.NOT_REQUIRED -> ConsentStatus.NOTREQUIRED
        ConsentInformation.ConsentStatus.OBTAINED -> ConsentStatus.OBTAINED
        else -> ConsentStatus.UNKNOWN
      },
      canRequestAds = info.canRequestAds(),
      isConsentFormAvailable = info.isConsentFormAvailable,
      privacyOptionsRequirement = when (info.privacyOptionsRequirementStatus) {
        ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED -> PrivacyOptionsRequirement.REQUIRED
        ConsentInformation.PrivacyOptionsRequirementStatus.NOT_REQUIRED -> PrivacyOptionsRequirement.NOTREQUIRED
        else -> PrivacyOptionsRequirement.UNKNOWN
      }
    )
  }
}
