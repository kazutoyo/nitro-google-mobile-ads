package com.margelo.nitro.googlemobileads

import android.content.pm.PackageManager
import com.google.android.libraries.ads.mobile.sdk.MobileAds
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration as SdkConfiguration
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration.MaxAdContentRating as SdkRating
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration.TagForChildDirectedTreatment
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration.TagForUnderAgeOfConsent
import com.google.android.libraries.ads.mobile.sdk.initialization.AdapterStatus
import com.google.android.libraries.ads.mobile.sdk.initialization.InitializationConfig
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridMobileAds : HybridMobileAdsSpec() {
  companion object : HybridMobileAdsSpec.Companion {
    private var pendingConfiguration: SdkConfiguration? = null

    override fun initialize(): Promise<Unit> {
      val promise = Promise<Unit>()
      val context = AndroidHost.activity.applicationContext
      // The Next-Gen SDK takes the App ID explicitly; read it from the standard manifest entry.
      @Suppress("DEPRECATION")
      val appId = context.packageManager
        .getApplicationInfo(context.packageName, PackageManager.GET_META_DATA)
        .metaData?.getString("com.google.android.gms.ads.APPLICATION_ID")
      if (appId == null) {
        promise.reject(IllegalStateException("Add com.google.android.gms.ads.APPLICATION_ID meta-data to AndroidManifest.xml."))
        return promise
      }
      // initialize() does disk work, so it runs off the main thread.
      Thread {
        try {
          val config = InitializationConfig.Builder(appId)
          synchronized(this) { pendingConfiguration }?.let(config::setRequestConfiguration)
          MobileAds.initialize(context, config.build()) {
            synchronized(this) { applyPendingConfiguration() }
            promise.resolve()
          }
        } catch (error: Exception) {
          promise.reject(error)
        }
      }.start()
      return promise
    }

    override fun openAdInspector(): Promise<Unit> {
      val promise = Promise<Unit>()
      MobileAds.openAdInspector { error ->
        onMain {
          if (error == null) promise.resolve() else promise.reject(Exception(error.message))
        }
      }
      return promise
    }

    override fun setTestDeviceIds(ids: Array<String>) {
      setRequestConfiguration(RequestConfiguration(ids, null, null, null))
    }

    @Synchronized
    override fun setRequestConfiguration(configuration: RequestConfiguration) {
      val current = pendingConfiguration ?: if (MobileAds.isInitialized) {
        MobileAds.getRequestConfiguration()
      } else {
        SdkConfiguration.Builder().build()
      }
      val rating = when (configuration.maxAdContentRating) {
        MaxAdContentRating.G -> SdkRating.MAX_AD_CONTENT_RATING_G
        MaxAdContentRating.PG -> SdkRating.MAX_AD_CONTENT_RATING_PG
        MaxAdContentRating.T -> SdkRating.MAX_AD_CONTENT_RATING_T
        MaxAdContentRating.MA -> SdkRating.MAX_AD_CONTENT_RATING_MA
        null -> current.maxAdContentRating
      }
      val childDirected = when (configuration.tagForChildDirectedTreatment) {
        true -> TagForChildDirectedTreatment.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE
        false -> TagForChildDirectedTreatment.TAG_FOR_CHILD_DIRECTED_TREATMENT_FALSE
        null -> current.tagForChildDirectedTreatment
      }
      val underAge = when (configuration.tagForUnderAgeOfConsent) {
        true -> TagForUnderAgeOfConsent.TAG_FOR_UNDER_AGE_OF_CONSENT_TRUE
        false -> TagForUnderAgeOfConsent.TAG_FOR_UNDER_AGE_OF_CONSENT_FALSE
        null -> current.tagForUnderAgeOfConsent
      }
      pendingConfiguration = SdkConfiguration.Builder()
        .setTestDeviceIds(configuration.testDeviceIds?.toList() ?: current.testDeviceIds)
        .setMaxAdContentRating(rating)
        .setTagForChildDirectedTreatment(childDirected)
        .setTagForUnderAgeOfConsent(underAge)
        .setPublisherPrivacyPersonalizationState(current.publisherPrivacyPersonalizationState)
        .setAgeRestrictedTreatment(current.ageRestrictedTreatment)
        .setCoarseLocationCollectionEnabled(current.isCoarseLocationCollectionEnabled)
        .build()
      if (MobileAds.isInitialized) applyPendingConfiguration()
    }

    private fun applyPendingConfiguration() {
      pendingConfiguration?.let(MobileAds::setRequestConfiguration)
      pendingConfiguration = null
    }

    override fun getAdapterInitializationStatuses(): Array<AdapterInitializationStatus> {
      if (!MobileAds.isInitialized) return emptyArray()
      return MobileAds.getInitializationStatus().adapterStatusMap.map { (name, status) ->
        AdapterInitializationStatus(
          name,
          status.initializationState == AdapterStatus.InitializationState.COMPLETE,
          status.description,
          status.latency.toDouble()
        )
      }.toTypedArray()
    }
  }
}
